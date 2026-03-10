import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { analyzeSecurityControls } from '../services/geminiService';
import { Loader2 } from 'lucide-react';

export default function ControlReview({ result, onResult }: { result: string | null, onResult: (res: string) => void }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firewallRules: '',
    userPermissions: '',
    openPorts: '',
    runningServices: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await analyzeSecurityControls(formData);
      onResult(res || '');
    } catch (error) {
      console.error(error);
      alert('Failed to analyze controls.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Security Control Review</h2>
        <p className="text-slate-600">Analyze firewall rules, permissions, ports, and services for misconfigurations.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Firewall Rules</label>
            <textarea
              className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              rows={3}
              placeholder="e.g., ALLOW TCP 22 ANY, ALLOW TCP 80 ANY"
              value={formData.firewallRules}
              onChange={(e) => setFormData({ ...formData, firewallRules: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">User Permissions</label>
            <textarea
              className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              rows={3}
              placeholder="e.g., admin: all, guest: read-only, dev: sudo access"
              value={formData.userPermissions}
              onChange={(e) => setFormData({ ...formData, userPermissions: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Open Ports</label>
            <input
              type="text"
              className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              placeholder="e.g., 21, 22, 23, 80, 443, 3306"
              value={formData.openPorts}
              onChange={(e) => setFormData({ ...formData, openPorts: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Running Services</label>
            <input
              type="text"
              className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              placeholder="e.g., vsftpd, sshd, apache2, mysql"
              value={formData.runningServices}
              onChange={(e) => setFormData({ ...formData, runningServices: e.target.value })}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 px-4 rounded-xl transition-colors flex justify-center items-center"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
            {loading ? 'Analyzing...' : 'Analyze Controls'}
          </button>
        </form>
      </div>

      {result && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 prose prose-slate max-w-none">
          <ReactMarkdown>{result}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}
