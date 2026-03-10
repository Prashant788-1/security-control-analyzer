import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { generateFinalReport } from '../services/geminiService';
import { Loader2, Download } from 'lucide-react';

export default function FinalReport({ appState, onResult }: { appState: any, onResult: (res: string) => void }) {
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await generateFinalReport(appState);
      onResult(res || '');
    } catch (error) {
      console.error(error);
      alert('Failed to generate report.');
    } finally {
      setLoading(false);
    }
  };

  const hasData = appState.controlReviewResult || appState.hardeningChecklistResult || appState.networkDesignResult;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Security Improvement Recommendation</h2>
        <p className="text-slate-600">Generate a final executive report summarizing findings and strategic improvements.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        {!hasData && (
          <div className="mb-6 p-4 bg-amber-50 text-amber-800 rounded-xl border border-amber-200">
            <strong>Note:</strong> You haven't completed any of the previous modules yet. The report will be generic.
          </div>
        )}
        
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 px-4 rounded-xl transition-colors flex justify-center items-center"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
          {loading ? 'Compiling Report...' : 'Generate Final Report'}
        </button>
      </div>

      {appState.finalReport && (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 prose prose-slate max-w-none">
          <div className="flex justify-end mb-4">
            <button 
              onClick={() => {
                const blob = new Blob([appState.finalReport], { type: 'text/markdown' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'Security_Report.md';
                a.click();
              }}
              className="flex items-center space-x-2 text-sm text-slate-600 hover:text-emerald-600 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Markdown</span>
            </button>
          </div>
          <ReactMarkdown>{appState.finalReport}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}
