
import React, { useState } from 'react';
import { AppView, EmailMessage } from './types';
import Sidebar from './components/Sidebar';
import EmailClient from './components/EmailClient';
import OrgDashboard from './components/OrgDashboard';
import RegisterOrg from './components/RegisterOrg';
import ComposeEmail from './components/ComposeEmail';
import SecurityCenter from './components/SecurityCenter';
import { INITIAL_EMAILS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('SECURITY_CENTER');
  const [searchQuery, setSearchQuery] = useState('');
  const [emails, setEmails] = useState<EmailMessage[]>(INITIAL_EMAILS);
  const [lastSelectedEmailId, setLastSelectedEmailId] = useState<string | null>(null);

  const handleSendEmail = (newEmail: EmailMessage) => {
    setEmails([newEmail, ...emails]);
    setView('MAILBOX');
  };

  const navigateToEmail = (email: EmailMessage) => {
    setLastSelectedEmailId(email.id);
    setView('MAILBOX');
  };

  const renderView = () => {
    switch (view) {
      case 'SECURITY_CENTER':
        return <SecurityCenter emails={emails} onViewEmail={navigateToEmail} />;
      case 'MAILBOX':
        return <EmailClient searchQuery={searchQuery} emails={emails} initialSelectedId={lastSelectedEmailId} />;
      case 'ORG_DASHBOARD':
        return <OrgDashboard searchQuery={searchQuery} />;
      case 'REGISTRATION':
        return <RegisterOrg />;
      case 'COMPOSE':
        return <ComposeEmail onSend={handleSendEmail} />;
      default:
        return <SecurityCenter emails={emails} onViewEmail={navigateToEmail} />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden">
      <Sidebar currentView={view} setView={setView} />
      
      <main className="flex-1 relative overflow-hidden flex flex-col">
        {/* Top Header */}
        <header className="h-16 flex items-center justify-between px-8 bg-white border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-4">
            <div className="relative">
              <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
              <input 
                type="text" 
                placeholder="Search mail, threats, or keys..." 
                className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm w-80 focus:ring-2 focus:ring-blue-500 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase">System Status</span>
              <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-green-50 text-green-700 text-[10px] font-bold border border-green-100">
                <i className="fa-solid fa-circle text-[6px]"></i>
                SECURE
              </span>
            </div>
            
            <div className="h-8 w-[1px] bg-slate-100"></div>
            
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-sm font-bold text-slate-800 leading-none">Admin User</div>
                <div className="text-[10px] text-slate-400 font-medium">Security Officer</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-200">
                <i className="fa-solid fa-user-shield"></i>
              </div>
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-hidden">
          {renderView()}
        </div>
      </main>

      {/* Persistent Security Toast (Mobile/Global Hint) */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-4 max-w-sm border border-slate-700 animate-bounce-short">
          <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
            <i className="fa-solid fa-shield-virus text-xl"></i>
          </div>
          <div>
            <p className="text-xs font-bold mb-0.5">Phishing Shield Active</p>
            <p className="text-[10px] text-slate-400 leading-tight">VeriMail is monitoring incoming headers for cryptographic validity.</p>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes bounce-short {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-short {
          animation: bounce-short 3s ease-in-out infinite;
        }
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
    </div>
  );
};

export default App;
