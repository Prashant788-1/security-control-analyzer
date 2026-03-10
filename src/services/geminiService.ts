import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeSecurityControls(data: any) {
  const prompt = `
    Analyze the following system security configurations and identify misconfigurations and security risks.
    Focus on: Open ports exposed to the internet, weak password policies, excessive user privileges, and insecure services (FTP, Telnet).
    Provide recommended secure configurations.
    
    Data:
    ${JSON.stringify(data, null, 2)}
    
    Format the output in Markdown. Include sections for "Detected Risks", "Risk Explanations", and "Recommended Secure Configurations".
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3.1-pro-preview',
    contents: prompt,
    config: {
      thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
      systemInstruction: "You are an expert cybersecurity engineer. Provide clear, actionable, and professional security analysis.",
    }
  });

  return response.text;
}

export async function generateHardeningChecklist(os: string) {
  const prompt = `
    Generate a system hardening checklist for ${os} systems.
    Include exactly 10 hardening actions.
    For each action, provide:
    - Description
    - Purpose
    - Priority level (High / Medium / Low)
    
    Format the output as a Markdown table or a clear list.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3.1-flash-lite-preview',
    contents: prompt,
    config: {
      systemInstruction: "You are an expert cybersecurity engineer. Provide concise and accurate hardening checklists.",
    }
  });

  return response.text;
}

export async function generateNetworkDesign(orgSize: string) {
  const prompt = `
    Generate a secure network architecture design for a ${orgSize} organization.
    Include the following components:
    - Internet
    - Firewall
    - DMZ
    - Internal network
    - Monitoring tools (IDS/IPS, SIEM)
    
    Provide a detailed explanation of the security benefits of this architecture.
    Format the output in Markdown.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3.1-pro-preview',
    contents: prompt,
    config: {
      thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
      systemInstruction: "You are an expert network security architect. Provide a robust and secure network design.",
    }
  });

  return response.text;
}

export async function generateFinalReport(appState: any) {
  const prompt = `
    Generate a comprehensive security report summarizing the findings from the previous modules.
    
    Previous Data:
    Control Review: ${appState.controlReviewResult ? 'Completed' : 'Not completed'}
    Hardening Checklist: ${appState.hardeningChecklistResult ? 'Completed' : 'Not completed'}
    Network Design: ${appState.networkDesignResult ? 'Completed' : 'Not completed'}
    
    Based on typical findings for these types of reviews, and any data provided above, recommend overall security improvements such as:
    - Multi-Factor Authentication
    - Intrusion Detection Systems
    - Network segmentation
    - Regular security audits
    
    Format the output as a professional executive summary report in Markdown.
    Include sections for:
    - Executive Summary
    - Key Detected Issues
    - Risk Explanation
    - Recommended Fixes & Strategic Improvements
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3.1-pro-preview',
    contents: prompt,
    config: {
      thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
      systemInstruction: "You are a Chief Information Security Officer (CISO). Write a professional, executive-level security report.",
    }
  });

  return response.text;
}
