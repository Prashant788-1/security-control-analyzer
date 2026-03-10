import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { generateHardeningChecklist } from '../services/geminiService';
import { Loader2, Monitor, Terminal } from 'lucide-react';

export default function HardeningChecklist({ result, onResult }: { result: string | null, onResult: (res: string) => void }) {
  const [loading, setLoading] = useState(false);
  const [os, setOs] = useState<'Linux' | 'Windows'>('Linux');

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await generateHardeningChecklist(os);
      onResult(res || '');
    } catch (error) {
      console.error(error);
      alert('Failed to generate checklist.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">System Hardening Checklist</h2>
        <p className="text-slate-600">Generate a 10-point hardening checklist for your target operating system.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setOs('Linux')}
            className={`flex-1 flex items-center justify-center space-x-2 py-4 rounded-xl border-2 transition-all ${
              os === 'Linux' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-200 hover:border-slate-300 text-slate-600'
            }`}
          >
            <Terminal className="w-5 h-5" />
            <span className="font-semibold">Linux</span>
          </button>
          <button
            onClick={() => setOs('Windows')}
            className={`flex-1 flex items-center justify-center space-x-2 py-4 rounded-xl border-2 transition-all ${
              os === 'Windows' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-200 hover:border-slate-300 text-slate-600'
            }`}
          >
            <Monitor className="w-5 h-5" />
            <span className="font-semibold">Windows</span>
          </button>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 px-4 rounded-xl transition-colors flex justify-center items-center"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
          {loading ? 'Generating Checklist...' : `Generate ${os} Checklist`}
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
