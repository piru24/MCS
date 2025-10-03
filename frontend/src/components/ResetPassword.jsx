import { useState, useEffect } from 'react';
import { Mail, Lock, ArrowRight, Shield, Cpu, Network, KeyRound } from 'lucide-react';

const ResetPassword = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Get email from URL query params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const emailParam = params.get('email');
    if (emailParam) {
      setEmail(decodeURIComponent(emailParam));
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMsg('');
    
    try {
      // Replace with your actual axios call
      const response = await fetch('http://localhost:5000/api/auth/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, otp, newPassword }),
      });
      
      const res = await response.json();
      
      if (!response.ok) {
        throw new Error(res.msg || 'Failed to reset password');
      }

      setMsg('Password reset successfully');
      
      setTimeout(() => {
        window.location.href = '/login';
      }, 1500);
      
    } catch (err) {
      setMsg(err.message || 'Failed to reset password');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-[#01249A] to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#01249A] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-32 left-1/2 w-72 h-72 bg-[#01249A] rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-pulse" style={{ animationDelay: '0.7s' }}></div>
        
        {/* Circuit Pattern */}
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

      {/* Floating Tech Icons */}
      <div className="absolute top-20 left-20 animate-bounce" style={{ animationDuration: '3s' }}>
        <Cpu className="w-8 h-8 text-blue-400 opacity-30" />
      </div>
      <div className="absolute bottom-32 right-32 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
        <Network className="w-10 h-10 text-blue-500 opacity-30" />
      </div>
      <div className="absolute top-1/3 right-20 animate-bounce" style={{ animationDuration: '5s', animationDelay: '2s' }}>
        <Shield className="w-7 h-7 text-blue-400 opacity-30" />
      </div>

      {/* Main Reset Password Container */}
      <div className="relative z-10 w-full max-w-md">
        
        {/* Glassmorphism Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-gray-200 transform transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_20px_80px_rgba(1,36,154,0.3)]">
          
          {/* Header with Logo/Icon */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#01249A] to-blue-600 rounded-2xl mb-4 shadow-lg transform rotate-6 hover:rotate-0 transition-transform duration-300">
              <KeyRound className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-[#01249A] mb-2 tracking-tight">
              Reset Password
            </h1>
            <p className="text-gray-600 text-sm leading-relaxed">
              Enter the OTP sent to your email and create a new password.
            </p>
          </div>

          {/* Error/Success Message */}
          {msg && (
            <div className={`mb-6 p-4 rounded-xl text-sm text-center font-medium ${
              msg.includes('success') 
                ? 'bg-green-50 text-green-700 border border-green-200' 
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}>
              {msg}
            </div>
          )}

          {/* Reset Password Form */}
          <div className="space-y-5">
            
            {/* Email Input */}
            <div>
              <label className="block text-[#01249A] font-semibold mb-2 text-sm">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="w-5 h-5 text-gray-400 group-focus-within:text-[#01249A] transition-colors" />
                </div>
                <input
                  type="email"
                  placeholder="Enter your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#01249A] focus:border-transparent transition-all duration-300"
                  required
                />
              </div>
            </div>

            {/* OTP Input */}
            <div>
              <label className="block text-[#01249A] font-semibold mb-2 text-sm">
                OTP Code
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-gray-400 group-focus-within:text-[#01249A] transition-colors" />
                </div>
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#01249A] focus:border-transparent transition-all duration-300 tracking-widest text-center text-lg font-semibold"
                  maxLength="6"
                  required
                />
              </div>
            </div>

            {/* New Password Input */}
            <div>
              <label className="block text-[#01249A] font-semibold mb-2 text-sm">
                New Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-gray-400 group-focus-within:text-[#01249A] transition-colors" />
                </div>
                <input
                  type="password"
                  placeholder="Enter your New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#01249A] focus:border-transparent transition-all duration-300"
                  required
                />
              </div>
            </div>

            {/* Reset Password Button */}
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#01249A] to-[#01245A] hover:from-[#01245A] hover:to-[#01249A] text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-[#01249A]/50 flex items-center justify-center group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Resetting...</span>
                </div>
              ) : (
                <div className="flex items-center">
                  <span>Reset Password</span>
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              )}
            </button>
          </div>

          {/* Back to Login Link */}
          <div className="mt-8 text-center">
            <button 
              onClick={() => window.location.href = '/login'}
              className="text-sm text-gray-600 hover:text-[#01249A] transition-colors font-medium inline-flex items-center gap-1"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              Back to Login
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center">
          <p className="text-blue-300/80 text-xs flex items-center justify-center">
            Secured by
            <Shield className="w-3 h-3 mx-1" />
            256-bit encryption
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;