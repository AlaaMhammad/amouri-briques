import { useState } from 'react';
import { ChevronRight, Mail, CheckCircle, Send } from 'lucide-react';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // محاكاة إرسال البريد الإلكتروني
    setTimeout(() => {
      setSubmitted(true);
    }, 500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 flex items-center justify-center p-4" dir="rtl">
        <div className="max-w-md w-full">
          {/* Success Card */}
          <div className="bg-slate-800/80 backdrop-blur-sm shadow-xl p-8 border-2 border-teal-600/30">
            <div className="text-center mb-6">
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-600 blur-xl opacity-50 animate-pulse"></div>
                  <div className="relative w-24 h-24 bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-2xl">
                    <CheckCircle className="w-12 h-12 text-white" />
                  </div>
                </div>
              </div>
              <h2 className="text-white mb-3 text-2xl font-bold">تم الإرسال بنجاح</h2>
              <p className="text-teal-300 leading-relaxed">
                تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني
              </p>
            </div>

            {/* Email Display */}
            <div className="bg-gradient-to-r from-teal-900/50 to-cyan-900/50 p-4 mb-6 border border-teal-600/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-600 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-teal-400 mb-0.5">تم الإرسال إلى</p>
                  <p className="text-sm text-white font-medium">{email}</p>
                </div>
              </div>
            </div>

            <button
              onClick={onBack}
              className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white py-4 transition-all shadow-lg hover:shadow-xl font-medium"
            >
              العودة لتسجيل الدخول
            </button>
          </div>

          {/* Info Note */}
          <div className="mt-6 bg-slate-800/80 backdrop-blur-sm p-4 text-center border-2 border-teal-600/30">
            <p className="text-xs text-teal-300">
              لم تستلم البريد؟ تحقق من مجلد الرسائل غير المرغوب فيها
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full">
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
          <h2 className="text-white mb-2 text-2xl font-bold">نسيت كلمة المرور؟</h2>
          <p className="text-teal-300">أدخل بريدك الإلكتروني لاستعادة كلمة المرور</p>
        </div>

        {/* Form Card */}
        <div className="bg-slate-800/80 backdrop-blur-sm shadow-xl p-8 border-2 border-teal-600/30">
          <form onSubmit={handleSubmit} className="space-y-5">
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

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white py-4 transition-all shadow-lg hover:shadow-xl font-medium flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              إرسال رابط الاستعادة
            </button>
          </form>
        </div>

        {/* Help Text */}
        <div className="mt-6 bg-gradient-to-r from-teal-900/30 to-cyan-900/30 p-5 border border-teal-600/30">
          <p className="text-sm text-teal-300 text-center leading-relaxed">
            سنرسل لك رابطاً آمناً لإعادة تعيين كلمة المرور الخاصة بك. تحقق من بريدك الإلكتروني خلال بضع دقائق.
          </p>
        </div>
      </div>
    </div>
  );
}