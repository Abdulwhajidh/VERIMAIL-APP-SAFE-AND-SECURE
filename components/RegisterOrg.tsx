
import React, { useState, useEffect } from 'react';

const RegisterOrg: React.FC = () => {
  const [step, setStep] = useState(1);
  const [privacyAgreed, setPrivacyAgreed] = useState(false);
  const [hasScrolledPrivacy, setHasScrolledPrivacy] = useState(false);
  const [twoFactorCode, setTwoFactorCode] = useState(['', '', '', '', '', '']);
  const [isVerifying2FA, setIsVerifying2FA] = useState(false);

  const handle2FAInput = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...twoFactorCode];
    newCode[index] = value.slice(-1);
    setTwoFactorCode(newCode);

    if (value && index < 5) {
      const nextInput = document.getElementById(`2fa-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify2FA = () => {
    setIsVerifying2FA(true);
    setTimeout(() => {
      setIsVerifying2FA(false);
      setStep(5);
    }, 1500);
  };

  const handlePrivacyScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollHeight - scrollTop <= clientHeight + 20) {
      setHasScrolledPrivacy(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 h-full flex flex-col justify-center">
      <div className="bg-white p-10 rounded-3xl shadow-2xl border border-slate-100 min-h-[600px] flex flex-col">
        <div className="mb-10 text-center">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner">
            <i className="fa-solid fa-building-shield text-3xl"></i>
          </div>
          <h1 className="text-2xl font-bold text-slate-800 mb-1">Organization Enrollment</h1>
          <p className="text-slate-500 text-sm">Follow the secure verification steps to join the trust network.</p>
        </div>

        {/* Enhanced Progress Bar */}
        <div className="flex justify-between mb-12 max-w-lg mx-auto w-full relative">
          <div className="absolute top-4 left-0 w-full h-0.5 bg-slate-100 -z-10"></div>
          <div 
            className="absolute top-4 left-0 h-0.5 bg-blue-600 -z-10 transition-all duration-500" 
            style={{ width: `${((step - 1) / 4) * 100}%` }}
          ></div>
          {[1, 2, 3, 4, 5].map((s) => (
            <div key={s} className="flex flex-col items-center gap-2 bg-white px-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black transition-all duration-500 ${
                step >= s ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-100 text-slate-400'
              }`}>
                {step > s ? <i className="fa-solid fa-check"></i> : s}
              </div>
              <span className={`text-[8px] font-bold uppercase tracking-widest ${
                step >= s ? 'text-blue-600' : 'text-slate-400'
              }`}>
                {s === 1 ? 'Profile' : s === 2 ? 'Domain' : s === 3 ? 'Privacy' : s === 4 ? '2-Step' : 'Final'}
              </span>
            </div>
          ))}
        </div>

        {/* Step 1: Details */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2 tracking-tighter">Legal Entity Name</label>
                <input type="text" className="w-full px-5 py-4 bg-slate-50 border border-transparent rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none" placeholder="e.g. Acme Corp Inc." />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2 tracking-tighter">Business Domain</label>
                <input type="text" className="w-full px-5 py-4 bg-slate-50 border border-transparent rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none" placeholder="acme.com" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2 tracking-tighter">Administrator Email</label>
              <input type="email" className="w-full px-5 py-4 bg-slate-50 border border-transparent rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none" placeholder="admin@acme.com" />
            </div>
            <button 
              onClick={() => setStep(2)}
              className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all flex items-center justify-center gap-2"
            >
              Continue to Domain Auth <i className="fa-solid fa-arrow-right text-xs"></i>
            </button>
          </div>
        )}

        {/* Step 2: Domain Verification */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-inner">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <i className="fa-solid fa-server"></i>
                </div>
                <div>
                  <p className="text-sm font-bold text-white">DNS TXT Configuration</p>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Ownership Proof Required</p>
                </div>
              </div>
              <div className="bg-black/40 p-5 rounded-2xl border border-slate-700/50 font-mono text-[11px] text-blue-300 break-all select-all flex justify-between items-center group">
                <span>verimail-site-verification=8kX9mP4rTz6wL2nQ7vB1jY5sH3dG9f</span>
                <i className="fa-solid fa-copy text-slate-600 group-hover:text-blue-400 cursor-pointer transition-colors"></i>
              </div>
              <p className="mt-6 text-[11px] text-slate-500 leading-relaxed">
                Please add this record to your DNS settings. Our background worker will poll your domain's nameservers every 15 minutes to verify propagation.
              </p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setStep(1)} className="flex-1 py-4 bg-slate-50 text-slate-500 rounded-2xl font-bold hover:bg-slate-100 transition-all">Back</button>
              <button onClick={() => setStep(3)} className="flex-[2] py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all">Verified, Next Step</button>
            </div>
          </div>
        )}

        {/* Step 3: Privacy Policy */}
        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 flex-1 flex flex-col">
            <div className="flex-1 flex flex-col">
              <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
                <i className="fa-solid fa-file-contract text-blue-600"></i>
                VeriMail Privacy & Data Policy
              </h3>
              <div 
                onScroll={handlePrivacyScroll}
                className="flex-1 bg-slate-50 border border-slate-100 rounded-2xl p-6 text-[12px] text-slate-600 leading-relaxed overflow-y-auto max-h-[250px] shadow-inner"
              >
                <p className="font-bold text-slate-800 mb-2">1. Data Encryption & Storage</p>
                <p className="mb-4">We use industry-standard AES-256 encryption for all organization metadata. Your cryptographic private keys never leave your secure perimeter; VeriMail only handles public verification tokens and hashes.</p>
                
                <p className="font-bold text-slate-800 mb-2">2. Processing of Sender Identities</p>
                <p className="mb-4">By enrolling, you grant VeriMail the right to verify the email headers of outgoing communications from your specified domain. We do not read the content of your emails beyond what is required for cryptographic signature validation.</p>
                
                <p className="font-bold text-slate-800 mb-2">3. Compliance and Auditing</p>
                <p className="mb-4">Our systems are audited annually for SOC2 Type II compliance. We provide full audit logs to your administrator regarding every verification request processed by our infrastructure.</p>

                <p className="font-bold text-slate-800 mb-2">4. User Rights</p>
                <p className="mb-4">You may revoke your organization's participation at any time, which will immediately invalidate all issued cryptographic tokens globally.</p>
                
                <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl text-blue-700 font-medium">
                  Scroll to the bottom to acknowledge the full agreement.
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className={`flex items-start gap-3 p-4 border rounded-2xl cursor-pointer transition-all ${
                privacyAgreed ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-100'
              }`}>
                <input 
                  type="checkbox" 
                  disabled={!hasScrolledPrivacy}
                  checked={privacyAgreed}
                  onChange={(e) => setPrivacyAgreed(e.target.checked)}
                  className="mt-1 w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500" 
                />
                <span className={`text-xs leading-tight font-medium ${hasScrolledPrivacy ? 'text-slate-700' : 'text-slate-300'}`}>
                  I have read and agree to the VeriMail Data Processing Agreement and Privacy Policy.
                </span>
              </label>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setStep(2)} className="flex-1 py-4 bg-slate-50 text-slate-500 rounded-2xl font-bold hover:bg-slate-100 transition-all">Back</button>
              <button 
                onClick={() => setStep(4)}
                disabled={!privacyAgreed}
                className={`flex-[2] py-4 rounded-2xl font-bold shadow-xl transition-all ${
                  privacyAgreed 
                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-100' 
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                }`}
              >
                Accept & Secure Account
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Two-Step Verification Process */}
        {step === 4 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 text-center py-4">
            <div className="max-w-xs mx-auto">
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 mb-6 flex flex-col items-center">
                <div className="bg-white p-4 rounded-2xl shadow-sm mb-4 border border-slate-100">
                  <div className="w-32 h-32 bg-slate-900 rounded-lg flex items-center justify-center relative overflow-hidden">
                    {/* Mock QR Code Pattern */}
                    <div className="grid grid-cols-4 gap-1 p-4 opacity-80">
                      {[...Array(16)].map((_, i) => (
                        <div key={i} className={`w-4 h-4 rounded-sm ${Math.random() > 0.5 ? 'bg-blue-400' : 'bg-white'}`}></div>
                      ))}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"></div>
                  </div>
                </div>
                <h4 className="text-sm font-bold text-slate-800 mb-1">Secure Admin Identity</h4>
                <p className="text-[10px] text-slate-500 leading-relaxed px-4">Scan this QR code with your authenticator app (Google, Microsoft, or Authy) to link your account.</p>
              </div>

              <div className="space-y-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Enter 6-Digit Code</p>
                <div className="flex justify-between gap-2">
                  {twoFactorCode.map((digit, i) => (
                    <input
                      key={i}
                      id={`2fa-${i}`}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handle2FAInput(i, e.target.value)}
                      className="w-10 h-14 bg-slate-50 border-2 border-transparent text-center text-xl font-bold rounded-xl focus:border-blue-500 focus:bg-white outline-none transition-all shadow-sm"
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setStep(3)} className="flex-1 py-4 bg-slate-50 text-slate-500 rounded-2xl font-bold hover:bg-slate-100 transition-all">Back</button>
              <button 
                onClick={handleVerify2FA}
                disabled={twoFactorCode.some(d => !d) || isVerifying2FA}
                className={`flex-[2] py-4 rounded-2xl font-bold shadow-xl transition-all flex items-center justify-center gap-3 ${
                  !twoFactorCode.some(d => !d)
                    ? 'bg-slate-900 text-white hover:bg-black shadow-slate-200' 
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                }`}
              >
                {isVerifying2FA ? (
                  <>
                    <i className="fa-solid fa-circle-notch fa-spin"></i> Validating...
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-lock text-xs"></i> Finalize Enrollment
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Step 5: Success */}
        {step === 5 && (
          <div className="text-center py-10 animate-in zoom-in-95 duration-700 flex-1 flex flex-col justify-center">
            <div className="relative inline-block mb-8">
              <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white shadow-2xl shadow-green-200">
                <i className="fa-solid fa-check text-4xl"></i>
              </div>
              <div className="absolute inset-0 bg-green-400 blur-3xl opacity-20 -z-10 animate-pulse"></div>
            </div>
            <h3 className="text-3xl font-black text-slate-800 mb-2 tracking-tight">System Fully Secured</h3>
            <p className="text-slate-500 mb-10 max-w-sm mx-auto leading-relaxed">
              Your organization is now enrolled in the global trust directory. Two-step verification is active for your account.
            </p>
            <button className="w-full py-5 bg-slate-900 text-white rounded-3xl font-bold hover:bg-black transition-all shadow-2xl shadow-slate-300 flex items-center justify-center gap-2 group">
              Enter Admin Dashboard
              <i className="fa-solid fa-arrow-right text-xs transition-transform group-hover:translate-x-1"></i>
            </button>
          </div>
        )}
      </div>
      
      <p className="mt-8 text-center text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">
        Verified by VeriMail Global Infrastructure • Security Protocol v2.4
      </p>
    </div>
  );
};

export default RegisterOrg;
