import React, { useState } from 'react';
import { Infinity, Smartphone, Mail, Lock, ArrowRight, Sparkles, User, ShieldCheck } from 'lucide-react';

interface LoginProps {
  onLogin: (userName: string, userEmail: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [name, setName] = useState('Alexandra Thorne');
  const [email, setEmail] = useState('alexandra.thorne@lifestyle.com');
  const [loginMethod, setLoginMethod] = useState<'options' | 'phone' | 'email'>('options');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [smsCode, setSmsCode] = useState('');
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSkipOrSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    onLogin(name || 'Alexandra Thorne', email || 'alexandra.thorne@lifestyle.com');
  };

  const handleGoogleLogin = () => {
    setIsVerifying(true);
    setTimeout(() => {
      onLogin('Alexandra Thorne', 'alexandra.thorne@lifestyle.com');
      setIsVerifying(false);
    }, 1200);
  };

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber) {
      setErrorMsg('Please enter a valid phone number');
      return;
    }
    setErrorMsg('');
    setIsSendingCode(true);
    setTimeout(() => {
      setIsSendingCode(false);
      setLoginMethod('phone'); // show OTP verification inputs
    }, 1000);
  };

  const handleSmsVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (smsCode.length < 4) {
      setErrorMsg('Please enter the 4-digit code');
      return;
    }
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      onLogin(name || 'Alexandra Thorne', 'phone-user@lifestyle.com');
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#fff8ef] text-[#1e1b12] flex items-center justify-center p-4 selection:bg-[#f4d03f] selection:text-[#6c5900] font-sans relative overflow-hidden">
      {/* Editorial Decorative Gradients / Circles */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#f4d03f]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#645f38]/10 blur-[140px] pointer-events-none" />

      {/* Main Content Container */}
      <main className="relative z-10 w-full max-w-[480px]">
        {/* Main Card with the specified rounded: 24px and off-white base */}
        <div className="bg-white rounded-[24px] p-8 md:p-10 shadow-[0_10px_30px_rgba(28,28,28,0.04)] border border-[#cfc6ae] flex flex-col items-center animate-fade-in relative transition-all">
          
          {/* Brand Identity */}
          <div className="flex flex-col items-center mb-8 text-center">
            {/* Gold-toned luxury icon representing the all_inclusive eternity logo */}
            <div className="w-16 h-16 bg-[#705d00] rounded-[16px] flex items-center justify-center mb-4 shadow-lg shadow-[#705d00]/20 transition-transform hover:scale-105 duration-300">
              <Infinity className="text-white w-9 h-9" />
            </div>

            <h1 className="text-[38px] md:text-[44px] font-extrabold tracking-tighter leading-none mb-1 text-[#1e1b12] font-display">
              OneForAll
            </h1>
            <p className="text-lg font-semibold text-[#1e1b12] tracking-tight">
              Warm Lifestyle System
            </p>
            <p className="text-xs text-[#4c4634] mt-1.5 max-w-xs font-medium leading-relaxed">
              Everything you need in one place. Experience professional grooming, organic farm delivery, and wellness boutique residences with calm, organized elegance.
            </p>
          </div>

          {/* Interactive States */}
          {loginMethod === 'options' && (
            <div className="w-full space-y-4">
              
              {/* Optional user-name customizer before logging in */}
              <div className="bg-[#fbf3e3] rounded-xl p-3.5 border border-[#cfc6ae]/40 mb-4 text-left">
                <span className="text-[10px] font-extrabold text-[#705d00] uppercase tracking-wider block mb-2 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#f4d03f] fill-current" />
                  <span>Personalize Session (Optional)</span>
                </span>
                
                <div className="space-y-2">
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4c4634]/70" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter Your Name"
                      className="w-full bg-[#fffdf7] border border-[#cfc6ae] rounded-lg pl-9 pr-3 py-1.5 text-xs text-[#1e1b12] focus:outline-none focus:border-[#f4d03f] focus:ring-1 focus:ring-[#f4d03f] font-semibold transition-all"
                    />
                  </div>
                  
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4c4634]/70" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your Email"
                      className="w-full bg-[#fffdf7] border border-[#cfc6ae] rounded-lg pl-9 pr-3 py-1.5 text-xs text-[#1e1b12] focus:outline-none focus:border-[#f4d03f] focus:ring-1 focus:ring-[#f4d03f] font-semibold transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                {/* Google login button */}
                <button
                  onClick={handleGoogleLogin}
                  disabled={isVerifying}
                  className="w-full group flex items-center justify-center gap-3 bg-white text-[#1e1b12] hover:bg-[#fffdf7] py-3 px-4 rounded-full text-xs font-bold transition-all shadow-[0_1px_2px_rgba(0,0,0,0.05)] border border-[#cfc6ae] active:scale-[0.98] cursor-pointer"
                >
                  {isVerifying ? (
                    <div className="w-5 h-5 border-2 border-[#705d00] border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <img 
                      alt="Google" 
                      className="w-5 h-5 object-contain" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDP27OhxrE-XhOxe8FZh3mdc92o-gOSF0-FGh-ySSn4OF43ApCXaFGphdKQw_RiCWHiOUz-O6iiZFeZdbVZ92UzMTh7kjIaOLvccnJT4rSCh8wqncxH-08GtaeHrSTp3Jzl-ALQTKEcL0F0WvqIhgwK97tKztTW7zGiB0WIjd1nMCWt0BwMfr2rwkbHzQcMTncz5UY_rOI5s3f025_bqpbHkR35TAIyfsG-vYvU-GI_cDKTThPRVCJplcJbmU4UNrq9jV-jcHsZrcjw"
                    />
                  )}
                  <span>Continue with Google</span>
                </button>

                {/* Phone Login Button */}
                <button
                  onClick={() => setLoginMethod('phone')}
                  className="w-full group flex items-center justify-center gap-3 bg-[#645f38] hover:bg-[#645f38]/95 text-white py-3 px-4 rounded-full text-xs font-bold transition-all active:scale-[0.98] cursor-pointer shadow-sm"
                >
                  <Smartphone className="w-4 h-4 text-[#e8e1af]" />
                  <span>Continue with Phone Number</span>
                </button>

                {/* Email Credentials Login */}
                <button
                  onClick={() => setLoginMethod('email')}
                  className="w-full group flex items-center justify-center gap-3 bg-[#111111] hover:bg-[#1c1c1c] text-white py-3 px-4 rounded-full text-xs font-bold transition-all active:scale-[0.98] cursor-pointer shadow-md"
                >
                  <Mail className="w-4 h-4 text-[#cfc6ae]" />
                  <span>Sign In with Password</span>
                </button>
              </div>

            </div>
          )}

          {/* Phone verification flow */}
          {loginMethod === 'phone' && (
            <div className="w-full space-y-4">
              <div className="text-left mb-2">
                <span className="text-[10px] font-extrabold text-[#705d00] uppercase tracking-wider block">Phone Verification</span>
                <p className="text-[11px] text-[#4c4634] mt-0.5">Please provide your mobile number to receive a secure SMS credentials passkey.</p>
              </div>

              {errorMsg && (
                <div className="text-[11px] text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-200">
                  {errorMsg}
                </div>
              )}

              {!isSendingCode && !smsCode ? (
                <form onSubmit={handlePhoneSubmit} className="space-y-3">
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4c4634]" />
                    <input
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+1 (555) 019-2834"
                      className="w-full bg-[#fffdf7] border border-[#cfc6ae] rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#1e1b12] focus:outline-none focus:border-[#f4d03f] focus:ring-1 focus:ring-[#f4d03f] font-semibold"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#111111] hover:bg-[#1c1c1c] text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <span>Request Passkey Code</span>
                    <ArrowRight className="w-4 h-4 text-[#f4d03f]" />
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSmsVerify} className="space-y-3">
                  <div className="text-[11px] bg-emerald-50 text-emerald-800 p-2.5 rounded-xl border border-emerald-200 font-semibold mb-2 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>SMS passcode dispatched to {phoneNumber}! Enter code <strong>4882</strong> to log in.</span>
                  </div>

                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4c4634]" />
                    <input
                      type="text"
                      required
                      maxLength={4}
                      value={smsCode}
                      onChange={(e) => setSmsCode(e.target.value.replace(/\D/g, ''))}
                      placeholder="Enter 4-digit SMS Code"
                      className="w-full bg-[#fffdf7] border border-[#cfc6ae] rounded-xl pl-9 pr-3 py-2.5 text-xs font-mono text-center tracking-widest text-[#1e1b12] focus:outline-none focus:border-[#f4d03f] focus:ring-1 focus:ring-[#f4d03f]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isVerifying}
                    className="w-full py-2.5 bg-[#705d00] hover:bg-[#705d00]/95 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                  >
                    {isVerifying && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                    <span>Verify & Continue</span>
                  </button>
                </form>
              )}

              <button
                onClick={() => { setLoginMethod('options'); setPhoneNumber(''); setSmsCode(''); }}
                className="text-[11px] font-bold text-[#4c4634] hover:text-[#705d00] transition-colors underline block mx-auto pt-2"
              >
                Go Back
              </button>
            </div>
          )}

          {/* Email credentials login flow */}
          {loginMethod === 'email' && (
            <form onSubmit={handleSkipOrSubmit} className="w-full space-y-4 text-left">
              <div className="mb-2">
                <span className="text-[10px] font-extrabold text-[#705d00] uppercase tracking-wider block">Credentials Sign In</span>
                <p className="text-[11px] text-[#4c4634] mt-0.5">Access your lifestyle profile using premium account authentication.</p>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-[#4c4634] block">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4c4634]/70" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alexandra@ Thorne.com"
                      className="w-full bg-[#fffdf7] border border-[#cfc6ae] rounded-xl pl-9 pr-3 py-2 text-xs text-[#1e1b12] focus:outline-none focus:border-[#f4d03f] focus:ring-1 focus:ring-[#f4d03f] font-semibold"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-[#4c4634] block">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4c4634]/70" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      className="w-full bg-[#fffdf7] border border-[#cfc6ae] rounded-xl pl-9 pr-3 py-2 text-xs text-[#1e1b12] focus:outline-none focus:border-[#f4d03f] focus:ring-1 focus:ring-[#f4d03f]"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-2.5 bg-[#111111] hover:bg-[#1c1c1c] text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
              >
                <span>Log In Securely</span>
              </button>

              <button
                onClick={() => setLoginMethod('options')}
                className="text-[11px] font-bold text-[#4c4634] hover:text-[#705d00] transition-colors underline block mx-auto pt-2"
              >
                Go Back
              </button>
            </form>
          )}

          {/* Divider line */}
          <div className="w-full border-t border-[#cfc6ae]/40 my-6" />

          {/* Skip / Continue as Guest link */}
          <div>
            <button
              onClick={() => handleSkipOrSubmit()}
              className="text-xs font-bold text-[#4c4634] hover:text-[#705d00] transition-colors py-1.5 px-4 underline decoration-[#cfc6ae] hover:decoration-[#705d00]"
            >
              Skip For Now
            </button>
          </div>

        </div>

        {/* Subtle Legal & Privacy Footer */}
        <div className="mt-6 text-center animate-fade-in opacity-80" style={{ animationDelay: '0.2s' }}>
          <p className="text-[10px] text-[#4c4634]/80 leading-normal px-6">
            By continuing, you agree to OneForAll's Terms of Service and Privacy Policy. Professional services delivered with elegance & sustainable carbon negative offsets.
          </p>
        </div>
      </main>
    </div>
  );
}
