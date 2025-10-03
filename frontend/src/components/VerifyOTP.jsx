import { useState } from 'react';
import { Mail, Lock, ArrowRight, Shield, Cpu, Network, CheckCircle } from 'lucide-react';

const VerifyOTP = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [msg, setMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);

  // ✅ Verify OTP
  const handleVerify = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMsg('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });

      const res = await response.json();

      if (!response.ok) throw new Error(res.msg || 'Invalid or expired OTP');

      setMsg('✅ Email verified successfully!');
      setTimeout(() => {
        window.location.href = '/login'; // redirect after success
      }, 1500);

    } catch (err) {
      setMsg(err.message || '❌ Invalid or expired OTP');
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Resend OTP
  const handleResend = async () => {
    if (!email) {
      setMsg('⚠️ Please enter your email first');
      return;
    }

    setIsResending(true);
    setMsg('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/resend-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const res = await response.json();

      if (!response.ok) throw new Error(res.msg || 'Failed to resend OTP');

      setMsg('📩 OTP resent to your email');
    } catch (err) {
      setMsg(err.message || '❌ Failed to resend OTP');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-[#01249A] to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background + floating icons remain same */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#01249A] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-32 left-1/2 w-72 h-72 bg-[#01249A] rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-pulse" style={{ animationDelay: '0.7s' }}></div>
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="50" cy="50" r="2" fill="#60a5fa"/>
                <line x1="50" y1="50" x2="50" y2="0" stroke="#60a5fa" strokeWidth="0.5"/>
                <line x1="50" y1="50" x2="100" y2="50" stroke="#60a5fa" strokeWidth="0.5"/>
                <circle cx="50" cy="0" r="1.5" fill="#60a5fa"/>
                <circle cx="100" cy="50" r="1.5" fill="#60a5fa"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#circuit)"/>
          </svg>
        </div>
      </div>

      {/* Floating Icons */}
      <div className="absolute top-20 left-20 animate-bounce" style={{ animationDuration: '3s' }}>
        <Cpu className="w-8 h-8 text-blue-400 opacity-30" />
      </div>
      <div className="absolute bottom-32 right-32 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
        <Network className="w-10 h-10 text-blue-500 opacity-30" />
      </div>
      <div className="absolute top-1/3 right-20 animate-bounce" style={{ animationDuration: '5s', animationDelay: '2s' }}>
        <Shield className="w-7 h-7 text-blue-400 opacity-30" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-gray-200 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_20px_80px_rgba(1,36,154,0.3)]">
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#01249A] to-blue-600 rounded-2xl mb-4 shadow-lg transform rotate-6 hover:rotate-0 transition-transform duration-300">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-[#01249A] mb-2">Verify Your Email</h1>
            <p className="text-gray-600 text-sm">Enter the OTP we sent to your email to complete verification.</p>
          </div>

          {/* Message */}
          {msg && (
            <div className={`mb-6 p-4 rounded-xl text-sm text-center font-medium ${
              msg.includes('✅') || msg.includes('📩') 
                ? 'bg-green-50 text-green-700 border border-green-200' 
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}>
              {msg}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleVerify} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-[#01249A] font-semibold mb-2 text-sm">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#01249A] focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* OTP */}
            <div>
              <label className="block text-[#01249A] font-semibold mb-2 text-sm">One-Time Password</label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl text-center text-lg font-semibold focus:ring-2 focus:ring-[#01249A] focus:outline-none"
                  maxLength="6"
                  required
                />
              </div>
            </div>

            {/* Resend OTP */}
            <div className="text-center">
              <button 
                type="button"
                onClick={handleResend}
                disabled={isResending}
                className="text-sm text-gray-600 hover:text-[#01249A] transition-colors"
              >
                {isResending ? 'Sending...' : "Didn't receive the code? "}
                {!isResending && <span className="text-[#01249A] underline">Resend OTP</span>}
              </button>
            </div>

            {/* Verify Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#01249A] to-[#01245A] text-white font-semibold py-4 rounded-xl transition hover:scale-[1.02] hover:shadow-2xl disabled:opacity-50"
            >
              {isLoading ? 'Verifying...' : 'Verify OTP'}
            </button>
          </form>

          {/* Footer */}
          <p className="mt-6 text-center text-sm text-gray-700">
            Already verified? <a href="/login" className="text-[#01249A] underline">Go to Login</a>
          </p>
        </div>

        <div className="mt-6 text-center text-blue-300/80 text-xs flex items-center justify-center">
          Secured by <Shield className="w-3 h-3 mx-1" /> 256-bit encryption
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;
