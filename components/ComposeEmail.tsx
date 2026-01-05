
import React, { useState, useEffect } from 'react';
import { EmailMessage, Organization } from '../types';
import { MOCK_ORGS } from '../constants';
import CryptoJS from 'crypto-js';

interface ComposeEmailProps {
  onSend: (email: EmailMessage) => void;
}

const ComposeEmail: React.FC<ComposeEmailProps> = ({ onSend }) => {
  const [to, setTo] = useState('user@example.com');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [verificationKey, setVerificationKey] = useState('');
  const [selectedOrg, setSelectedOrg] = useState<Organization>(MOCK_ORGS[0]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [keyValid, setKeyValid] = useState(false);
  
  // Encryption state
  const [isEncryptionEnabled, setIsEncryptionEnabled] = useState(false);
  const [encryptionKey, setEncryptionKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);

  // Mock real-time verification logic
  useEffect(() => {
    if (verificationKey.trim().length > 10) {
      setIsVerifying(true);
      const timer = setTimeout(() => {
        setIsVerifying(false);
        setKeyValid(verificationKey.startsWith('VERIFY_KEY_'));
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setKeyValid(false);
      setIsVerifying(false);
    }
  }, [verificationKey]);

  // Generate a random encryption key when enabled
  useEffect(() => {
    if (isEncryptionEnabled && !encryptionKey) {
      const randomKey = Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10);
      setEncryptionKey(randomKey.toUpperCase());
    }
  }, [isEncryptionEnabled]);

  const handleCopyKey = () => {
    navigator.clipboard.writeText(encryptionKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = () => {
    let finalBody = body;
    if (isEncryptionEnabled && encryptionKey) {
      finalBody = CryptoJS.AES.encrypt(body, encryptionKey).toString();
    }

    const newEmail: EmailMessage = {
      id: `em_${Date.now()}`,
      senderName: `${selectedOrg.name} Communications`,
      senderEmail: `official@${selectedOrg.domain}`,
      recipientEmail: to,
      subject: subject || '(No Subject)',
      body: finalBody || '(No Content)',
      timestamp: new Date().toISOString(),
      isVerified: keyValid,
      verificationKey: keyValid ? verificationKey : undefined,
      orgDetails: keyValid ? selectedOrg : undefined,
      isEncrypted: isEncryptionEnabled,
    };
    onSend(newEmail);
  };

  return (
    <div className="max-w-4xl mx-auto p-8 h-full flex flex-col">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col flex-1 overflow-hidden">
        {/* Editor Header */}
        <div className="bg-slate-900 text-white p-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <i className="fa-solid fa-pen-nib text-lg"></i>
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight">Compose Official Host Email</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Authorized Senders Only</p>
            </div>
          </div>
          <button className="text-slate-400 hover:text-white transition-colors">
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        {/* Editor Body */}
        <div className="p-8 space-y-6 flex-1 overflow-y-auto">
          {/* Sender Identity & Encryption Toggle */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center overflow-hidden p-2">
                  <img src={selectedOrg.logo} alt="Org" className="w-full h-full object-contain" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Sending As Host</p>
                  <select 
                    className="bg-transparent font-bold text-slate-800 border-none p-0 focus:ring-0 cursor-pointer"
                    value={selectedOrg.id}
                    onChange={(e) => {
                      const org = MOCK_ORGS.find(o => o.id === e.target.value);
                      if (org) setSelectedOrg(org);
                    }}
                  >
                    {MOCK_ORGS.map(org => (
                      <option key={org.id} value={org.id}>{org.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              {keyValid && <i className="fa-solid fa-shield-check text-blue-600 text-lg"></i>}
            </div>

            <div className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-center ${isEncryptionEnabled ? 'bg-indigo-50 border-indigo-200 shadow-sm' : 'bg-slate-50 border-slate-100'}`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <i className={`fa-solid fa-lock ${isEncryptionEnabled ? 'text-indigo-600' : 'text-slate-400'}`}></i>
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-tight">AES-256 Encryption</span>
                </div>
                <button 
                  onClick={() => setIsEncryptionEnabled(!isEncryptionEnabled)}
                  className={`w-10 h-5 rounded-full relative transition-colors ${isEncryptionEnabled ? 'bg-indigo-600' : 'bg-slate-300'}`}
                >
                  <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${isEncryptionEnabled ? 'left-6' : 'left-1'}`}></div>
                </button>
              </div>
              
              {isEncryptionEnabled && (
                <div className="space-y-3 animate-in slide-in-from-top-2 duration-300">
                  <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-indigo-100">
                    <input 
                      type={showKey ? "text" : "password"} 
                      value={encryptionKey}
                      onChange={(e) => setEncryptionKey(e.target.value)}
                      className="flex-1 bg-transparent border-none text-[10px] font-mono font-bold focus:ring-0 p-0 text-indigo-700"
                      placeholder="Set Decryption Password"
                    />
                    <button onClick={() => setShowKey(!showKey)} className="text-indigo-400 hover:text-indigo-600">
                      <i className={`fa-solid ${showKey ? 'fa-eye-slash' : 'fa-eye'} text-[10px]`}></i>
                    </button>
                    <button 
                      onClick={handleCopyKey}
                      className={`text-[10px] font-bold px-2 py-1 rounded-md transition-all ${
                        copied ? 'bg-green-100 text-green-700' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                      }`}
                    >
                      {copied ? <i className="fa-solid fa-check"></i> : <i className="fa-solid fa-copy"></i>}
                    </button>
                  </div>
                  <div className="bg-indigo-600/5 p-2 rounded-lg border border-dashed border-indigo-200">
                    <p className="text-[9px] text-indigo-600 leading-tight font-medium">
                      <i className="fa-solid fa-circle-info mr-1"></i>
                      Share this key with the recipient via a separate secure channel (e.g. Signal, SMS).
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex border-b border-slate-100 py-3">
              <span className="text-sm font-bold text-slate-400 w-16">To</span>
              <input 
                type="text" 
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="flex-1 bg-transparent border-none text-sm font-medium focus:ring-0 p-0"
              />
            </div>
            <div className="flex border-b border-slate-100 py-3">
              <span className="text-sm font-bold text-slate-400 w-16">Subject</span>
              <input 
                type="text" 
                placeholder="Official Notification Regarding..."
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="flex-1 bg-transparent border-none text-sm font-bold focus:ring-0 p-0"
              />
            </div>
            <div className="relative pt-2">
              <textarea 
                rows={10}
                placeholder="Compose your message here..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-2xl p-6 text-sm text-slate-700 leading-relaxed focus:ring-2 focus:ring-blue-500 transition-all shadow-inner resize-none"
              ></textarea>
              {isEncryptionEnabled && (
                <div className="absolute top-4 right-4 bg-indigo-600 text-white text-[8px] font-black px-2 py-1 rounded-full flex items-center gap-1 shadow-lg border border-white/20">
                  <i className="fa-solid fa-key text-[8px]"></i> AES-256 ACTIVE
                </div>
              )}
            </div>
          </div>

          {/* Verification Key Section */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Cryptographic Signing Key</label>
                <i className="fa-solid fa-circle-info text-slate-300 text-[10px] cursor-help" title="Paste your organization-issued employee signing key here to verify your identity as an official host."></i>
              </div>
              {isVerifying ? (
                <span className="text-[10px] text-blue-500 font-bold animate-pulse">VALIDATING WITH KMS...</span>
              ) : verificationKey && !keyValid ? (
                <span className="text-[10px] text-amber-500 font-bold">INVALID SIGNATURE FORMAT</span>
              ) : null}
            </div>
            <div className={`relative transition-all duration-300 ${keyValid ? 'ring-2 ring-blue-500 ring-offset-2 rounded-2xl' : ''}`}>
              <input 
                type="text" 
                placeholder="Paste your employee verification key (e.g. VERIFY_KEY_...)"
                className={`w-full px-6 py-4 bg-slate-900 text-blue-400 font-mono text-xs rounded-2xl border-none focus:ring-0 placeholder:text-slate-700 shadow-xl transition-all duration-500`}
                value={verificationKey}
                onChange={(e) => setVerificationKey(e.target.value)}
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
                {keyValid && <i className="fa-solid fa-circle-check text-blue-500 text-lg animate-in zoom-in"></i>}
                <i className="fa-solid fa-key text-slate-700"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Editor Footer */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-slate-600 transition-colors flex items-center justify-center">
              <i className="fa-solid fa-paperclip"></i>
            </button>
            {isEncryptionEnabled && (
              <p className="text-[10px] text-indigo-500 font-bold leading-none flex items-center gap-1.5">
                <i className="fa-solid fa-shield-halved"></i>
                CONTENT WILL BE SECURED WITH AES-256
              </p>
            )}
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-3 text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors">Discard</button>
            <button 
              onClick={handleSend}
              className={`px-8 py-3 rounded-xl font-bold text-sm shadow-xl transition-all flex items-center gap-2 ${
                keyValid 
                  ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200' 
                  : 'bg-slate-900 text-white hover:bg-black'
              }`}
            >
              {keyValid && <i className="fa-solid fa-shield-check"></i>}
              {keyValid ? 'Send Verified Email' : 'Send Regular Email'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComposeEmail;
