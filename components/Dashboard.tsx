
import React, { useEffect, useState, useCallback } from 'react';
import { GoogleGenAI } from '@google/genai';

interface DashboardProps {
  username: string;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ username, onLogout }) => {
  const [briefing, setBriefing] = useState<string>('');
  const [loading, setLoading] = useState(true);

  const fetchBriefing = useCallback(async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate a short, professional "Daily Intelligence Briefing" for a user named "${username}". 
                  The tone should be futuristic, secure, and slightly mysterious. 
                  Mention that the "Alpha Terminal" is active. Keep it under 150 words.`,
      });
      setBriefing(response.text || 'Unable to generate intelligence report at this time.');
    } catch (err) {
      console.error(err);
      setBriefing('Connectivity to Gemini Node lost. Manual protocols engaged.');
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    fetchBriefing();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
            Alpha Command Center
          </h1>
          <p className="text-slate-400 mt-1 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Authenticated as: <span className="text-indigo-300 font-mono">{username}</span>
          </p>
        </div>
        <button
          onClick={onLogout}
          className="px-6 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-slate-300 text-sm font-medium transition-colors"
        >
          Terminate Session
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Briefing Card */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-8 backdrop-blur-sm">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Intelligence Briefing
            </h3>
            {loading ? (
              <div className="space-y-4">
                <div className="h-4 bg-slate-700/50 rounded w-3/4 animate-pulse"></div>
                <div className="h-4 bg-slate-700/50 rounded w-full animate-pulse"></div>
                <div className="h-4 bg-slate-700/50 rounded w-2/3 animate-pulse"></div>
              </div>
            ) : (
              <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed font-light">
                {briefing.split('\n').map((para, i) => (
                  <p key={i} className="mb-4">{para}</p>
                ))}
              </div>
            )}
            <div className="mt-6 flex justify-end">
              <button 
                onClick={fetchBriefing}
                className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Refresh Data
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
              <span className="text-slate-500 text-xs uppercase tracking-widest font-semibold block mb-1">Network Load</span>
              <div className="text-2xl font-bold text-white mb-2">34.2 GB/s</div>
              <div className="w-full bg-slate-700 rounded-full h-1.5 overflow-hidden">
                <div className="bg-cyan-500 h-full w-[65%]" />
              </div>
            </div>
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
              <span className="text-slate-500 text-xs uppercase tracking-widest font-semibold block mb-1">Encrypted Nodes</span>
              <div className="text-2xl font-bold text-white mb-2">1,204 Active</div>
              <div className="w-full bg-slate-700 rounded-full h-1.5 overflow-hidden">
                <div className="bg-indigo-500 h-full w-[88%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Controls */}
        <div className="space-y-6">
          <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">System Status</h3>
            <ul className="space-y-4">
              {[
                { label: 'Core Processor', status: 'Optimal', color: 'text-green-400' },
                { label: 'Gemini Link', status: 'Connected', color: 'text-green-400' },
                { label: 'Memory Bank', status: 'Syncing', color: 'text-yellow-400' },
                { label: 'Security Firewall', status: 'Shielded', color: 'text-blue-400' },
              ].map((item, idx) => (
                <li key={idx} className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">{item.label}</span>
                  <span className={`font-mono ${item.color}`}>{item.status}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-indigo-600/20 to-cyan-600/20 border border-indigo-500/20 rounded-2xl p-6 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-lg font-semibold text-white mb-2 italic">Developer Note</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Welcome back, {username.split('@')[0]}. All modules are operational. The tea you were looking for is in the virtual canteen.
              </p>
            </div>
            <div className="absolute -bottom-4 -right-4 opacity-10">
              <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20,8H4V6H20V8M20,18H4V16H20V18M20,12H4V10H20V12Z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
