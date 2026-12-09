import { User } from '../App';
import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@masarlimted.shop';
  const DEMO_PASSWORD = '123456';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // التحقق من الحساب التجريبي فقط
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const demoUser: User = {
        name: 'أحمد الطباخ',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
      };
      
      // محاكاة تأخير API
      setTimeout(() => {
        onLogin(demoUser);
      }, 500);
    } else {
      setError('بيانات الدخول غير صحيحة. الرجاء استخدام إنشاء حساب جديد.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-400 to-cyan-600 blur-xl opacity-50"></div>
              <div className="relative w-28 h-28 bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-2xl">
                <span className="text-6xl">📟</span>
              </div>
            </div>
          </div>
          <h1 className="text-white mb-2 text-3xl font-bold">masar limted</h1>
          <p className="text-teal-300">خدمات التصليح الاحترافية</p>
        </div>

        {/* Login Card */}
        <div className="bg-slate-800/80 backdrop-blur-sm shadow-xl p-8 mb-6 border-2 border-teal-600/30">
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Error Message */}
            {error && (
              <div className="bg-gradient-to-r from-red-900/50 to-red-800/50 border-2 border-red-500 p-4 animate-fade-in">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-200">{error}</p>
                </div>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-sm text-teal-300 mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4 text-teal-400" />
                البريد الإلكتروني
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full bg-slate-900/50 py-4 px-4 border-2 border-teal-600/30 focus:border-teal-500 focus:outline-none transition-all text-white placeholder:text-gray-500"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm text-teal-300 mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4 text-teal-400" />
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-900/50 py-4 px-4 border-2 border-teal-600/30 focus:border-teal-500 focus:outline-none transition-all text-white placeholder:text-gray-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-teal-400 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 text-teal-600 border-teal-600 bg-slate-900 focus:ring-teal-500" 
                />
                <span className="text-teal-300">تذكرني</span>
              </label>
              <button 
                type="button" 
                className="text-teal-400 hover:text-teal-300 font-medium transition-colors" 
                onClick={onForgotPassword}
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white py-4 transition-all shadow-lg hover:shadow-xl font-medium"
            >
              تسجيل الدخول
            </button>
          </form>
        </div>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t-2 border-teal-600/30"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="px-4 bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-teal-400 text-sm font-medium">أو</span>
          </div>
        </div>

        {/* Sign Up Link */}
        <div className="text-center bg-slate-800/80 backdrop-blur-sm p-5 border-2 border-teal-600/30">
          <p className="text-teal-300 text-sm">
            ليس لديك حساب؟{' '}
            <button 
              className="text-teal-400 hover:text-teal-300 font-medium transition-colors" 
              onClick={onSignUp}
            >
              إنشاء حساب جديد
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}