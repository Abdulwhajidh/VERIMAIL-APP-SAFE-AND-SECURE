
import React, { useState, useMemo } from 'react';
import { VerificationKey, Organization } from '../types';
import { MOCK_ORGS } from '../constants';

interface OrgDashboardProps {
  searchQuery?: string;
}

const OrgDashboard: React.FC<OrgDashboardProps> = ({ searchQuery = '' }) => {
  const [keys, setKeys] = useState<VerificationKey[]>([
    {
      id: 'vk_1',
      orgId: 'org_1',
      employeeName: 'Jane Smith',
      employeeEmail: 'jane.smith@google.com',
      keyHash: 'sha256-8a7c2b3d...',
      createdAt: '2024-01-01',
      expiresAt: '2025-01-01'
    }
  ]);

  const [newEmployee, setNewEmployee] = useState({ name: '', email: '' });

  const filteredKeys = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return keys;

    return keys.filter((key) => 
      key.employeeName.toLowerCase().includes(query) ||
      key.employeeEmail.toLowerCase().includes(query)
    );
  }, [keys, searchQuery]);

  const generateKey = () => {
    if (!newEmployee.name || !newEmployee.email) return;
    
    const newKey: VerificationKey = {
      id: `vk_${Date.now()}`,
      orgId: 'org_1',
      employeeName: newEmployee.name,
      employeeEmail: newEmployee.email,
      keyHash: `sha256-${Math.random().toString(36).substring(7)}`,
      createdAt: new Date().toISOString().split('T')[0],
      expiresAt: new Date(Date.now() + 31536000000).toISOString().split('T')[0]
    };

    setKeys([...keys, newKey]);
    setNewEmployee({ name: '', email: '' });
  };

  const renderStatusBadge = (status: Organization['status']) => {
    switch (status) {
      case 'active':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-50 text-green-700 text-[10px] font-black border border-green-100 shadow-sm uppercase tracking-wider">
            <i className="fa-solid fa-circle-check"></i>
            Active
          </span>
        );
      case 'pending':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-[10px] font-black border border-amber-100 shadow-sm uppercase tracking-wider">
            <i className="fa-solid fa-clock"></i>
            Pending
          </span>
        );
      case 'revoked':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 text-red-700 text-[10px] font-black border border-red-100 shadow-sm uppercase tracking-wider">
            <i className="fa-solid fa-circle-xmark"></i>
            Revoked
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-slate-800 mb-2 tracking-tight">Organization Trust Console</h1>
          <p className="text-slate-500 font-medium">Manage verification lifecycles and global trust directory statuses.</p>
        </div>
        <div className="bg-blue-600 px-4 py-2 rounded-xl text-white text-xs font-bold shadow-lg shadow-blue-100 flex items-center gap-2 cursor-pointer hover:bg-blue-700 transition-colors">
          <i className="fa-solid fa-shield-plus"></i> New Org Registration
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Trust Network Directory */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
              <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest">Trust Directory</h2>
              <span className="text-[10px] font-bold text-slate-400">{MOCK_ORGS.length} Registered</span>
            </div>
            <div className="divide-y divide-slate-50 max-h-[600px] overflow-y-auto">
              {MOCK_ORGS.map((org) => (
                <div key={org.id} className="p-5 hover:bg-slate-50 transition-colors group cursor-pointer">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-xl border border-slate-100 p-1.5 shadow-sm group-hover:scale-110 transition-transform">
                        <img src={org.logo} alt={org.name} className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all" />
                      </div>
                      <div>
                        <h3 className="text-xs font-black text-slate-800 leading-tight">{org.name}</h3>
                        <p className="text-[10px] text-slate-400 font-medium">{org.domain}</p>
                      </div>
                    </div>
                    {renderStatusBadge(org.status)}
                  </div>
                  <div className="flex justify-between items-center mt-2 px-1">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">Registered: {new Date(org.verifiedAt).toLocaleDateString([], { month: 'short', year: 'numeric' })}</span>
                    <i className="fa-solid fa-arrow-right text-[10px] text-slate-200 group-hover:text-blue-500 transition-colors"></i>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Org Profile Summary for Current Admin */}
          <div className="bg-slate-900 p-6 rounded-[2rem] shadow-2xl text-white relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 text-white opacity-5 text-7xl transition-transform group-hover:rotate-12 duration-700">
              <i className="fa-solid fa-fingerprint"></i>
            </div>
            <div className="relative z-10">
              <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-4">Your Admin Profile</p>
              <div className="flex items-center gap-4 mb-6">
                <img src={MOCK_ORGS[0].logo} alt="Org Logo" className="w-12 h-12 object-contain bg-white rounded-xl p-1" />
                <div>
                  <h2 className="text-lg font-bold">{MOCK_ORGS[0].name}</h2>
                  <p className="text-xs text-slate-400">{MOCK_ORGS[0].domain}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                  <p className="text-[9px] font-bold text-slate-500 uppercase mb-1">Status</p>
                  <p className="text-xs font-bold text-green-400 flex items-center gap-1.5">
                    <i className="fa-solid fa-circle text-[6px]"></i> Active
                  </p>
                </div>
                <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                  <p className="text-[9px] font-bold text-slate-500 uppercase mb-1">Active Keys</p>
                  <p className="text-xs font-bold text-white">{keys.length} Issued</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Management */}
        <div className="lg:col-span-2 space-y-8">
          {/* Issue New Key */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] text-8xl">
              <i className="fa-solid fa-key-skeleton"></i>
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-3">
                <i className="fa-solid fa-key text-blue-600"></i>
                Provision Verification Key
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest ml-1">Employee Legal Name</label>
                  <input 
                    type="text" 
                    value={newEmployee.name}
                    onChange={(e) => setNewEmployee({...newEmployee, name: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent rounded-2xl text-sm font-semibold focus:ring-4 focus:ring-blue-500/10 focus:bg-white focus:border-blue-500 transition-all outline-none"
                    placeholder="e.g. John Doe"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest ml-1">Employee Email Address</label>
                  <input 
                    type="email" 
                    value={newEmployee.email}
                    onChange={(e) => setNewEmployee({...newEmployee, email: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent rounded-2xl text-sm font-semibold focus:ring-4 focus:ring-blue-500/10 focus:bg-white focus:border-blue-500 transition-all outline-none"
                    placeholder="e.g. john@google.com"
                  />
                </div>
              </div>
              <button 
                onClick={generateKey}
                className="w-full py-4 bg-blue-600 text-white rounded-[1.25rem] font-black text-sm hover:bg-blue-700 shadow-2xl shadow-blue-100 transition-all flex items-center justify-center gap-3 group active:scale-[0.98]"
              >
                <i className="fa-solid fa-plus-circle transition-transform group-hover:rotate-90"></i>
                Authorize & Generate Secure Key
              </button>
            </div>
          </div>

          {/* Key List */}
          <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/20">
              <div>
                <h3 className="text-lg font-black text-slate-800 tracking-tight">Active Trust Tokens</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Verified Organization Senders</p>
              </div>
              <div className="flex gap-2">
                <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-400 hover:text-slate-600 shadow-sm flex items-center justify-center transition-all">
                  <i className="fa-solid fa-file-export text-xs"></i>
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50">
                    <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Sender Identity</th>
                    <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Security Hash</th>
                    <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Expiry</th>
                    <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredKeys.map((key) => (
                    <tr key={key.id} className="group hover:bg-slate-50 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black text-[10px] shadow-sm">
                            {key.employeeName.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="font-bold text-sm text-slate-800">{key.employeeName}</div>
                            <div className="text-[10px] text-slate-400 font-medium">{key.employeeEmail}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 font-mono text-[10px] text-slate-500 w-fit group-hover:bg-white transition-colors">
                          {key.keyHash}
                        </div>
                      </td>
                      <td className="px-8 py-6 text-xs text-slate-500 font-bold">
                        {new Date(key.expiresAt).toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' })}
                      </td>
                      <td className="px-8 py-6 text-right">
                        <button className="w-8 h-8 rounded-lg bg-red-50 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 flex items-center justify-center ml-auto">
                          <i className="fa-solid fa-trash-can text-xs"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredKeys.length === 0 && (
              <div className="p-16 text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                  <i className="fa-solid fa-inbox text-slate-200 text-2xl"></i>
                </div>
                <p className="text-sm font-bold text-slate-300">
                  {searchQuery ? 'No senders match your current filter.' : 'No active keys provisioned.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrgDashboard;
