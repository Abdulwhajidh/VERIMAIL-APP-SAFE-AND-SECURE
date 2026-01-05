
import React, { useState, useMemo, useEffect } from 'react';
import { EmailMessage } from '../types';
import { analyzeEmailSecurity, SecurityAnalysis } from '../services/geminiService';
import CryptoJS from 'crypto-js';

interface EmailClientProps {
  searchQuery: string;
  emails: EmailMessage[];
  initialSelectedId?: string | null;
}

const EmailClient: React.FC<EmailClientProps> = ({ searchQuery, emails, initialSelectedId }) => {
  const [selectedEmail, setSelectedEmail] = useState<EmailMessage | null>(null);
  const [analysis, setAnalysis] = useState<SecurityAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [expandedEmailIds, setExpandedEmailIds] = useState<Set<string>>(new Set());
  
  // Decryption state
  const [decryptionKey, setDecryptionKey] = useState('');
  const [decryptedBody, setDecryptedBody] = useState<string | null>(null);
  const [decryptionError, setDecryptionError] = useState(false);

  useEffect(() => {
    if (initialSelectedId) {
      const email = emails.find(e => e.id === initialSelectedId);
      if (email) setSelectedEmail(email);
    }
  }, [initialSelectedId, emails]);

  useEffect(() => {
    // Reset decryption state when email changes
    setDecryptedBody(null);
    setDecryptionKey('');
    setDecryptionError(false);
    setAnalysis(null);
  }, [selectedEmail]);

  const filteredEmails = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return emails;

    return emails.filter((email) => 
      email.senderName.toLowerCase().includes(query) ||
      email.senderEmail.toLowerCase().includes(query) ||
      email.subject.toLowerCase().includes(query) ||
      email.body.toLowerCase().includes(query)
    );
  }, [emails, searchQuery]);

  const toggleExpand = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setExpandedEmailIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSelectEmail = (email: EmailMessage) => {
    setSelectedEmail(email);
  };

  const handleDecrypt = () => {
    if (!selectedEmail || !decryptionKey) return;
    try {
      const bytes = CryptoJS.AES.decrypt(selectedEmail.body, decryptionKey);
      const originalText = bytes.toString(CryptoJS.enc.Utf8);
      if (originalText && originalText.length > 0) {
        setDecryptedBody(originalText);
        setDecryptionError(false);
      } else {
        throw new Error('Incorrect key');
      }
    } catch (e) {
      setDecryptionError(true);
      setDecryptedBody(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedEmail) return;
    setIsAnalyzing(true);
    // Use decrypted body if available for a more accurate analysis
    const emailToAnalyze = decryptedBody 
      ? { ...selectedEmail, body: decryptedBody } 
      : selectedEmail;
    const result = await analyzeEmailSecurity(emailToAnalyze);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="flex h-full bg-white rounded-tl-3xl shadow-2xl overflow-hidden">
      {/* Email List */}
      <div className="w-1/3 border-r border-slate-100 flex flex-col bg-slate-50/20">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <h2 className="text-xl font-bold text-slate-800">Inbox</h2>
          <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-full">
            {filteredEmails.length}
          </span>
        </div>
        <div className="overflow-y-auto flex-1 p-2 space-y-1">
          {filteredEmails.length > 0 ? (
            filteredEmails.map((email) => {
              const isExpanded = expandedEmailIds.has(email.id);
              const isSelected = selectedEmail?.id === email.id;
              
              return (
                <div
                  key={email.id}
                  onClick={() => handleSelectEmail(email)}
                  className={`relative group p-4 cursor-pointer rounded-2xl border transition-all duration-300 ${
                    isSelected 
                      ? 'bg-white border-blue-200 shadow-lg ring-1 ring-blue-50 z-10' 
                      : isExpanded
                        ? 'bg-white border-slate-200 shadow-md ring-1 ring-slate-100'
                        : 'bg-transparent border-transparent hover:bg-white hover:border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className={`font-bold text-sm truncate transition-colors ${isSelected ? 'text-blue-700' : 'text-slate-800'}`}>
                          {email.senderName}
                        </span>
                        {email.isVerified && (
                          <div className="bg-blue-50 p-0.5 rounded-full" title="Verified Sender">
                            <i className="fa-solid fa-circle-check text-blue-500 text-[10px]"></i>
                          </div>
                        )}
                        {email.isEncrypted && (
                          <div className="bg-indigo-50 p-0.5 rounded-full" title="Encrypted Content">
                            <i className="fa-solid fa-lock text-indigo-500 text-[10px]"></i>
                          </div>
                        )}
                      </div>
                      <h4 className={`text-xs font-semibold truncate transition-colors ${isSelected ? 'text-slate-700' : 'text-slate-600'}`}>
                        {email.subject}
                      </h4>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap">
                        {new Date(email.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <button 
                        onClick={(e) => toggleExpand(e, email.id)}
                        className={`w-7 h-7 flex items-center justify-center rounded-xl transition-all duration-300 ${
                          isExpanded 
                            ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                            : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200 group-hover:text-slate-600'
                        }`}
                        title={isExpanded ? "Collapse preview" : "Expand preview"}
                      >
                        <i className={`fa-solid fa-chevron-down text-[10px] transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}></i>
                      </button>
                    </div>
                  </div>
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isExpanded ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-8 opacity-70 mt-1'
                  }`}>
                    {email.isEncrypted ? (
                      <p className="text-[10px] font-bold text-indigo-500 flex items-center gap-2 italic uppercase tracking-tight">
                        <i className="fa-solid fa-lock text-[10px]"></i> End-to-end encrypted message
                      </p>
                    ) : (
                      <p className={`text-xs text-slate-500 leading-relaxed ${
                        isExpanded ? 'bg-slate-50 p-3 rounded-xl border border-slate-100 italic' : 'line-clamp-2'
                      }`}>
                        {email.body}
                      </p>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="flex flex-col items-center justify-center p-12 text-slate-400 animate-in fade-in duration-500">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <i className="fa-solid fa-magnifying-glass text-xl opacity-30"></i>
              </div>
              <p className="text-sm font-medium">No results found for your search</p>
            </div>
          )}
        </div>
      </div>

      {/* Email Content Container */}
      <div className="flex-1 flex flex-col bg-slate-50/30">
        {selectedEmail ? (
          <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="p-8 bg-white border-b border-slate-100 shadow-sm relative z-20">
              <div className="flex justify-between items-start mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {selectedEmail.isVerified ? (
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-100 shadow-sm">
                        <i className="fa-solid fa-shield-check"></i>
                        OFFICIALLY VERIFIED SENDER
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100 shadow-sm">
                        <i className="fa-solid fa-triangle-exclamation"></i>
                        UNVERIFIED SENDER
                      </span>
                    )}
                    {selectedEmail.isEncrypted && (
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-100 shadow-sm">
                        <i className="fa-solid fa-lock"></i>
                        AES-256 ENCRYPTED
                      </span>
                    )}
                  </div>
                  <h1 className="text-2xl font-bold text-slate-800 mb-4 tracking-tight">{selectedEmail.subject}</h1>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 border border-white shadow-inner flex items-center justify-center font-bold text-slate-500 text-lg uppercase">
                      {selectedEmail.senderName.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800">{selectedEmail.senderName}</span>
                        <span className="text-slate-400 text-sm font-medium">&lt;{selectedEmail.senderEmail}&gt;</span>
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        to me • {new Date(selectedEmail.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all">
                    <i className="fa-solid fa-star"></i>
                  </button>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-100 flex items-center gap-2">
                  <i className="fa-solid fa-reply"></i> Reply
                </button>
                <button 
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="px-6 py-2.5 bg-slate-900 hover:bg-black text-white rounded-xl text-sm font-bold transition-all flex items-center gap-2 ml-auto shadow-xl shadow-slate-200"
                >
                  {isAnalyzing ? (
                    <i className="fa-solid fa-spinner fa-spin"></i>
                  ) : (
                    <i className="fa-solid fa-wand-magic-sparkles"></i>
                  )}
                  AI Security Audit
                </button>
              </div>
            </div>

            <div className="p-8 flex-1 overflow-y-auto">
              {/* Message Content with Decryption UI */}
              <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 min-h-[300px] flex flex-col relative">
                {selectedEmail.isEncrypted && !decryptedBody ? (
                  <div className="flex-1 flex flex-col items-center justify-center py-12 animate-in fade-in duration-500">
                    <div className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-[2rem] flex items-center justify-center mb-6 shadow-inner ring-8 ring-indigo-50/50">
                      <i className="fa-solid fa-lock-keyhole text-4xl"></i>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2 tracking-tight">Confidential Payload</h3>
                    <p className="text-sm text-slate-500 mb-8 max-w-xs text-center leading-relaxed font-medium">
                      This content is secured with military-grade AES-256 encryption. Unlock with the out-of-band decryption key.
                    </p>
                    <div className="w-full max-w-sm flex flex-col gap-4">
                      <div className="relative">
                        <input 
                          type="password" 
                          placeholder="Decryption Password"
                          value={decryptionKey}
                          onChange={(e) => setDecryptionKey(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleDecrypt()}
                          className={`w-full px-6 py-4 bg-slate-50 border-2 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-indigo-100 transition-all outline-none ${
                            decryptionError ? 'border-red-200 bg-red-50 text-red-600' : 'border-transparent hover:border-slate-100'
                          }`}
                        />
                        {decryptionError && (
                          <p className="text-[10px] text-red-500 font-bold mt-2 uppercase tracking-tight ml-2 animate-in slide-in-from-top-1">
                            <i className="fa-solid fa-circle-exclamation mr-1"></i> Decryption failed. Check your key.
                          </p>
                        )}
                        {/* Hint for demo purposes */}
                        {selectedEmail.id === 'em_encrypt_demo' && !decryptionError && (
                          <p className="text-[10px] text-slate-400 mt-2 italic text-center">Hint: SECURE-PASS-2024</p>
                        )}
                      </div>
                      <button 
                        onClick={handleDecrypt}
                        className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-2 group active:scale-95"
                      >
                        <i className="fa-solid fa-unlock text-xs transition-transform group-hover:rotate-12"></i> 
                        Decrypt Confidential Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="prose prose-slate max-w-none animate-in fade-in duration-500">
                    {decryptedBody && (
                      <div className="mb-8 p-4 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center justify-between shadow-sm animate-in slide-in-from-top-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100">
                            <i className="fa-solid fa-shield-check"></i>
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-indigo-700 uppercase tracking-widest leading-none mb-0.5">Content Decrypted</p>
                            <p className="text-[9px] text-indigo-500 font-bold uppercase tracking-tighter">Verified Integrity • AES-256 Symmetric Stream</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => setDecryptedBody(null)}
                          className="text-indigo-400 hover:text-indigo-600 transition-colors px-2"
                        >
                          <i className="fa-solid fa-lock"></i>
                        </button>
                      </div>
                    )}
                    <p className="text-slate-700 text-base leading-relaxed whitespace-pre-wrap font-medium">
                      {decryptedBody || selectedEmail.body}
                    </p>
                  </div>
                )}
                
                {selectedEmail.isVerified && (
                  <div className="mt-16 p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 flex items-start gap-4 shadow-sm group">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-blue-600 shadow-sm shrink-0 border border-blue-100 group-hover:scale-110 transition-transform">
                      <i className="fa-solid fa-key"></i>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-blue-900 mb-1 flex items-center gap-2">
                        Cryptographic Identity Verified
                        <i className="fa-solid fa-circle-check text-blue-500"></i>
                      </p>
                      <p className="text-xs text-blue-700 mb-3 opacity-80">
                        This message was digitally signed by authorized systems at {selectedEmail.orgDetails?.domain}.
                      </p>
                      <div className="bg-white/50 p-3 rounded-lg border border-blue-100 font-mono text-[10px] text-blue-600 break-all select-all flex justify-between items-center">
                        <span>{selectedEmail.verificationKey}</span>
                        <i className="fa-solid fa-copy ml-2 opacity-30 hover:opacity-100 cursor-pointer transition-opacity"></i>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {analysis && (
                <div className="mt-8 bg-slate-900 text-slate-200 p-8 rounded-[2.5rem] shadow-2xl border-l-8 border-blue-500 relative overflow-hidden group animate-in slide-in-from-bottom-4">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <i className="fa-solid fa-microchip text-8xl"></i>
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/20">
                          <i className="fa-solid fa-bolt-lightning text-blue-400 text-xl"></i>
                        </div>
                        <div>
                          <h3 className="font-bold text-white text-lg tracking-tight">AI Forensics Audit</h3>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Model: Gemini 3 Flash</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className={`text-xs font-black uppercase tracking-widest ${
                            analysis.threatLevel === 'LOW' ? 'text-green-400' : 
                            analysis.threatLevel === 'MEDIUM' ? 'text-amber-400' : 'text-red-400'
                          }`}>
                            {analysis.threatLevel} RISK LEVEL
                          </div>
                          <div className="text-[10px] text-slate-500 font-bold">Risk Score: {analysis.riskScore}/100</div>
                        </div>
                        <div className="w-14 h-14 rounded-full border-4 border-slate-800 flex items-center justify-center relative">
                           <svg className="w-full h-full transform -rotate-90">
                            <circle className="text-slate-800" strokeWidth="4" stroke="currentColor" fill="transparent" r="22" cx="28" cy="28" />
                            <circle 
                              className={analysis.riskScore > 70 ? 'text-red-500' : analysis.riskScore > 30 ? 'text-amber-500' : 'text-green-500'} 
                              strokeWidth="4" 
                              strokeDasharray={138.2} 
                              strokeDashoffset={138.2 * (1 - analysis.riskScore / 100)} 
                              strokeLinecap="round" 
                              stroke="currentColor" 
                              fill="transparent" 
                              r="22" cx="28" cy="28" 
                            />
                          </svg>
                          <span className="absolute text-[10px] font-bold">{analysis.riskScore}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                      <div className="space-y-4">
                        <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Summary</h4>
                        <p className="text-slate-300 text-sm leading-relaxed">{analysis.summary}</p>
                      </div>
                      <div className="space-y-4">
                        <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Key Findings</h4>
                        <ul className="space-y-2">
                          {analysis.findings.map((finding, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                              <i className="fa-solid fa-caret-right mt-0.5 text-blue-500"></i>
                              {finding}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-800 flex justify-between items-center">
                       <div className="px-4 py-2 bg-white/5 rounded-xl border border-white/5">
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">Final Verdict</p>
                        <p className={`text-sm font-bold ${analysis.riskScore > 50 ? 'text-red-400' : 'text-green-400'}`}>
                          {analysis.verdict}
                        </p>
                       </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 animate-in fade-in duration-1000">
            <div className="relative mb-8">
              <i className="fa-solid fa-envelope-open text-8xl opacity-10"></i>
              <div className="absolute inset-0 flex items-center justify-center">
                <i className="fa-solid fa-magnifying-glass text-2xl opacity-20"></i>
              </div>
            </div>
            <h3 className="text-lg font-bold text-slate-300 mb-1">Preview Selection</h3>
            <p className="text-sm text-slate-300 opacity-60">Select a message from your inbox to begin analysis</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmailClient;
