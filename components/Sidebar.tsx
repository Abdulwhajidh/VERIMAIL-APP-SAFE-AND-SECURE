
import React from 'react';
import { AppView } from '../types';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'SECURITY_CENTER', label: 'Security Center', icon: 'fa-shield-halved', color: 'text-indigo-600' },
    { id: 'MAILBOX', label: 'Inbox', icon: 'fa-inbox' },
    { id: 'COMPOSE', label: 'Compose Official', icon: 'fa-paper-plane' },
    { id: 'ORG_DASHBOARD', label: 'Org Console', icon: 'fa-building-shield' },
    { id: 'REGISTRATION', label: 'Register Org', icon: 'fa-building-circle-check' },
  ];

  return (
    <div className="w-64 bg-white border-r border-slate-200 flex flex-col h-full">
      <div className="p-6 border-b border-slate-100 flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg text-white">
          <i className="fa-solid fa-envelope-circle-check text-xl"></i>
        </div>
        <h1 className="font-bold text-xl text-slate-800 tracking-tight">VeriMail</h1>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as AppView)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative group ${
              currentView === item.id 
                ? 'bg-blue-50 text-blue-700 font-semibold shadow-sm' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
            }`}
          >
            <i className={`fa-solid ${item.icon} text-lg ${item.id === 'SECURITY_CENTER' && currentView !== 'SECURITY_CENTER' ? 'text-indigo-500' : ''}`}></i>
            <span>{item.label}</span>
            {item.id === 'SECURITY_CENTER' && (
              <span className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white"></span>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 p-4 rounded-xl">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Security Status</p>
          <div className="flex items-center gap-2 text-green-600 font-medium text-sm">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            System Protected
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
