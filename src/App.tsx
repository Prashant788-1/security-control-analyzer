import React, { useState } from 'react';
import { Shield, Server, Network, FileText, Activity } from 'lucide-react';
import ControlReview from './components/ControlReview';
import HardeningChecklist from './components/HardeningChecklist';
import NetworkDesign from './components/NetworkDesign';
import FinalReport from './components/FinalReport';

function App() {
  const [activeTab, setActiveTab] = useState('review');
  const [appState, setAppState] = useState({
    controlReviewResult: null,
    hardeningChecklistResult: null,
    networkDesignResult: null,
    finalReport: null,
  });

  const updateState = (key: string, value: any) => {
    setAppState((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col">
        <div className="p-6 flex items-center space-x-3 text-white">
          <Shield className="w-8 h-8 text-emerald-400" />
          <span className="text-xl font-bold tracking-tight">SecAnalyzer</span>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <NavItem
            icon={<Activity />}
            label="Control Review"
            active={activeTab === 'review'}
            onClick={() => setActiveTab('review')}
          />
          <NavItem
            icon={<Server />}
            label="Hardening Checklist"
            active={activeTab === 'checklist'}
            onClick={() => setActiveTab('checklist')}
          />
          <NavItem
            icon={<Network />}
            label="Network Design"
            active={activeTab === 'network'}
            onClick={() => setActiveTab('network')}
          />
          <NavItem
            icon={<FileText />}
            label="Final Report"
            active={activeTab === 'report'}
            onClick={() => setActiveTab('report')}
          />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto">
          {activeTab === 'review' && (
            <ControlReview result={appState.controlReviewResult} onResult={(res) => updateState('controlReviewResult', res)} />
          )}
          {activeTab === 'checklist' && (
            <HardeningChecklist result={appState.hardeningChecklistResult} onResult={(res) => updateState('hardeningChecklistResult', res)} />
          )}
          {activeTab === 'network' && (
            <NetworkDesign result={appState.networkDesignResult} onResult={(res) => updateState('networkDesignResult', res)} />
          )}
          {activeTab === 'report' && (
            <FinalReport appState={appState} onResult={(res) => updateState('finalReport', res)} />
          )}
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
        active ? 'bg-emerald-500/10 text-emerald-400' : 'hover:bg-slate-800 hover:text-white'
      }`}
    >
      <div className="w-5 h-5 flex items-center justify-center">
        {icon}
      </div>
      <span className="font-medium">{label}</span>
    </button>
  );
}

export default App;
