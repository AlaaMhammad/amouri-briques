import { useState } from 'react';
import { User } from '../App';
import { ChevronRight, User as UserIcon, Mail, Lock, Eye, EyeOff, Shield } from 'lucide-react';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!agreedToTerms) {
      alert('يجب الموافقة على شروط الاستخدام وسياسة الخصوصية للمتابعة');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      alert('كلمة المرور غير متطابقة');
      return;
    }

    if (formData.password.length < 6) {
      alert('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    const newUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    };
    
    setTimeout(() => {
      onSignUp(newUser);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-6 text-teal-300 hover:text-teal-200 flex items-center gap-2 transition-colors bg-slate-800/80 backdrop-blur-sm px-4 py-2 border border-teal-600/30"
        >
          <ChevronRight className="w-5 h-5" />
          رجوع
        </button>
        
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-400 to-cyan-600 blur-xl opacity-50"></div>
              <div className="relative w-24 h-24 bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-2xl">
                <span className="text-5xl">📟</span>
              </div>
            </div>
          </div>
          <h2 className="text-white mb-2 text-2xl font-bold">إنشاء حساب جديد</h2>
          <p className="text-teal-300">انضم إلى masar limted</p>
        </div>

        {/* SignUp Card */}
        <div className="bg-slate-800/80 backdrop-blur-sm shadow-xl p-8 border-2 border-teal-600/30">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Field */}
            <div>
              <label className="block text-sm text-teal-300 mb-2 flex items-center gap-2">
                <UserIcon className="w-4 h-4 text-teal-400" />
                الاسم الكامل
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="أحمد محمد"
                className="w-full bg-slate-900/50 py-4 px-4 border-2 border-teal-600/30 focus:border-teal-500 focus:outline-none text-white placeholder:text-gray-500"
              />
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-sm text-teal-300 mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4 text-teal-400" />
                البريد الإلكتروني
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="example@email.com"
                className="w-full bg-slate-900/50 py-4 px-4 border-2 border-teal-600/30 focus:border-teal-500 focus:outline-none text-white placeholder:text-gray-500"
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
                  minLength={6}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full bg-slate-900/50 py-4 px-4 border-2 border-teal-600/30 focus:border-teal-500 focus:outline-none text-white placeholder:text-gray-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-teal-400 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <p className="text-xs text-teal-400 mt-2 flex items-center gap-1">
                <Shield className="w-3 h-3" />
                يجب أن تكون 6 أحرف على الأقل
              </p>
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="block text-sm text-teal-300 mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4 text-teal-400" />
                تأكيد كلمة المرور
              </label>
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-slate-900/50 py-4 px-4 border-2 border-teal-600/30 focus:border-teal-500 focus:outline-none text-white placeholder:text-gray-500"
              />
            </div>

            {/* Terms Checkbox */}
            <div className="bg-gradient-to-r from-teal-900/30 to-cyan-900/30 border-2 border-teal-600/30 p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-1 w-5 h-5 text-teal-600 border-teal-600 bg-slate-900 focus:ring-teal-500"
                />
                <span className="text-sm text-teal-200 flex-1">
                  أوافق على{' '}
                  <button 
                    type="button"
                    onClick={onTerms}
                    className="text-teal-400 hover:text-teal-300 underline font-medium"
                  >
                    شروط الاستخدام
                  </button>
                  {' '}و{' '}
                  <button 
                    type="button"
                    onClick={onPrivacy}
                    className="text-teal-400 hover:text-teal-300 underline font-medium"
                  >
                    سياسة الخصوصية
                  </button>
                  {' '}الخاصة بـ masar limted *
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!agreedToTerms}
              className={`w-full py-4 transition-all shadow-lg font-medium ${
                agreedToTerms 
                  ? 'bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white hover:shadow-xl' 
                  : 'bg-slate-700 text-gray-400 cursor-not-allowed'
              }`}
            >
              إنشاء الحساب
            </button>
          </form>
        </div>

        {/* Age Notice */}
        <div className="mt-6 text-center bg-slate-800/80 backdrop-blur-sm p-4 border-2 border-teal-600/30">
          <p className="text-xs text-teal-300 flex items-center justify-center gap-2">
            <Shield className="w-4 h-4 text-teal-400" />
            بإنشاء حساب، أنت تقر بأن عمرك 18 عاماً أو أكثر
          </p>
        </div>
      </div>
    </div>
  );
}