import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { generateNetworkDesign } from '../services/geminiService';
import { Loader2 } from 'lucide-react';

export default function NetworkDesign({ result, onResult }: { result: string | null, onResult: (res: string) => void }) {
  const [loading, setLoading] = useState(false);
  const [orgSize, setOrgSize] = useState('Small Company (1-50 employees)');

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await generateNetworkDesign(orgSize);
      onResult(res || '');
    } catch (error) {
      console.error(error);
      alert('Failed to generate network design.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Secure Network Design</h2>
        <p className="text-slate-600">Generate a secure network architecture tailored to organization size.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">Organization Size</label>
          <select
            value={orgSize}
            onChange={(e) => setOrgSize(e.target.value)}
            className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-white"
          >
            <option value="Small Company (1-50 employees)">Small Company (1-50 employees)</option>
            <option value="Medium Enterprise (51-500 employees)">Medium Enterprise (51-500 employees)</option>
            <option value="Large Corporation (500+ employees)">Large Corporation (500+ employees)</option>
          </select>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 px-4 rounded-xl transition-colors flex justify-center items-center"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
          {loading ? 'Designing Architecture...' : 'Generate Network Design'}
        </button>
      </div>

      {result && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 prose prose-slate max-w-none">
          <ReactMarkdown>{result}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}
