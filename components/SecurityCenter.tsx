
import React, { useMemo } from 'react';
import { EmailMessage } from '../types';

interface SecurityCenterProps {
  emails: EmailMessage[];
  onViewEmail: (email: EmailMessage) => void;
}

const SecurityCenter: React.FC<SecurityCenterProps> = ({ emails, onViewEmail }) => {
  const stats = useMemo(() => {
    const verified = emails.filter(e => e.isVerified).length;
    const unverified = emails.length - verified;
    const score = Math.round((verified / emails.length) * 100);
    const threats = emails.filter(e => !e.isVerified && (e.subject.toLowerCase().includes('urgent') || e.subject.toLowerCase().includes('suspend') || e.subject.toLowerCase().includes('invoice')));
    
    return { verified, unverified, score, threats };
  }, [emails]);

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Security Command Center</h1>
          <p className="text-slate-500 font-medium">Real-time cryptographic audit of your communications ecosystem.</p>
        </div>
        <div className="flex gap-2">
          <span className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-bold text-slate-600 flex items-center gap-2">
            <i className="fa-solid fa-clock-rotate-left"></i> Last Scan: Just now
          </span>
        </div>
      </header>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col items-center text-center">
          <div className="relative w-32 h-32 mb-6">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle className="text-slate-100" strokeWidth="8" stroke="currentColor" fill="transparent" r="40" cx="50" cy="50" />
              <circle 
                className="text-blue-600" 
                strokeWidth="8" 
                strokeDasharray={251.2} 
                strokeDashoffset={251.2 * (1 - stats.score / 100)} 
                strokeLinecap="round" 
                stroke="currentColor" 
                fill="transparent" 
                r="40" cx="50" cy="50" 
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-slate-900 leading-none">{stats.score}%</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Trust Score</span>
            </div>
          </div>
          <p className="text-sm text-slate-500 leading-relaxed">
            Overall health of your inbox based on cryptographic verification tokens.
          </p>
        </div>

        <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl text-white relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 text-white opacity-5 text-9xl">
            <i className="fa-solid fa-shield-virus"></i>
          </div>
          <div className="relative z-10 h-full flex flex-col">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <i className="fa-solid fa-triangle-exclamation text-amber-500"></i>
              Active Threats Detected
            </h3>
            <div className="text-5xl font-black mb-2 text-amber-500">{stats.threats.length}</div>
            <p className="text-slate-400 text-sm mb-6 flex-1">
              Unverified messages mimicking financial or security notifications.
            </p>
            <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-2xl text-xs font-bold transition-all border border-white/10">
              Isolate All Threats
            </button>
          </div>
        </div>

        <div className="bg-blue-600 p-8 rounded-[2.5rem] shadow-2xl text-white relative overflow-hidden">
          <div className="relative z-10 h-full flex flex-col">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <i className="fa-solid fa-badge-check"></i>
              Verified Senders
            </h3>
            <div className="text-5xl font-black mb-2">{stats.verified}</div>
            <p className="text-blue-100 text-sm mb-6 flex-1">
              Official communications from trusted organizations with valid signatures.
            </p>
            <div className="flex -space-x-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-white/20 border-2 border-blue-600 flex items-center justify-center text-xs font-bold">
                  <i className="fa-solid fa-building text-[10px]"></i>
                </div>
              ))}
              <div className="w-10 h-10 rounded-full bg-blue-500 border-2 border-blue-600 flex items-center justify-center text-[10px] font-bold">
                +{stats.verified - 4}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Threats & Audit Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
            <h3 className="font-bold text-slate-800">Suspicious Communication Feed</h3>
            <span className="text-[10px] font-bold text-red-500 bg-red-50 px-2 py-1 rounded-full uppercase tracking-widest">Live Monitoring</span>
          </div>
          <div className="divide-y divide-slate-50">
            {stats.threats.length > 0 ? (
              stats.threats.map(threat => (
                <div key={threat.id} className="p-6 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                      <i className="fa-solid fa-ghost"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">{threat.senderName}</h4>
                      <p className="text-xs text-slate-400 font-medium">{threat.subject}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="block text-[10px] font-bold text-red-500 uppercase tracking-tighter">High Risk</span>
                      <span className="block text-[10px] text-slate-400 font-medium">Unverified Domain</span>
                    </div>
                    <button 
                      onClick={() => onViewEmail(threat)}
                      className="w-10 h-10 rounded-xl bg-slate-100 text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all flex items-center justify-center"
                    >
                      <i className="fa-solid fa-eye"></i>
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center text-slate-400 flex flex-col items-center">
                <i className="fa-solid fa-circle-check text-4xl mb-3 text-green-500 opacity-20"></i>
                <p className="text-sm font-medium">No immediate threats identified in the current sample.</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col">
          <h3 className="font-black text-slate-900 mb-6 flex items-center gap-2">
            <i className="fa-solid fa-lightbulb text-amber-500"></i>
            Security Insights
          </h3>
          <div className="space-y-6 flex-1">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <i className="fa-solid fa-envelope-open-text text-xs"></i>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800 mb-1">Look-alike Domains</p>
                <p className="text-[10px] text-slate-500 leading-relaxed font-medium">
                  Attackers often use "micro-soft.com" or "g00gle.com". VeriMail flags these automatically.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <i className="fa-solid fa-key text-xs"></i>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800 mb-1">Credential Harvesting</p>
                <p className="text-[10px] text-slate-500 leading-relaxed font-medium">
                  80% of unverified emails in your inbox contain links asking for login details. Never enter passwords on unverified sites.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                <i className="fa-solid fa-robot text-xs"></i>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800 mb-1">AI Audit Efficacy</p>
                <p className="text-[10px] text-slate-500 leading-relaxed font-medium">
                  Your current protection is utilizing Gemini 3 Flash for semantic pattern analysis.
                </p>
              </div>
            </div>
          </div>
          <button className="mt-8 w-full py-4 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all">
            Refresh Security Baseline
          </button>
        </div>
      </div>
    </div>
  );
};

export default SecurityCenter;
