import { User } from '../App';
import { Zap, UserCircle, HelpCircle, LogOut, Shield, FileText, ChevronLeft, Phone, Mail } from 'lucide-react';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onAccountInfo: () => void;
  onSettings: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onDeleteAccount: () => void;
}

export function Profile({ user, onLogout, onAccountInfo, onSettings, onHelp, onPrivacy, onTerms, onDeleteAccount }: ProfileProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 p-4 pb-24" dir="rtl">
      {/* Hero Header with Profile */}
      <div className="mb-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600/20 to-cyan-600/20 backdrop-blur-3xl"></div>
        
        <div className="relative bg-gradient-to-br from-teal-600 to-cyan-700 p-8 shadow-2xl">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-cyan-400/20 -translate-x-16 -translate-y-16"></div>
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-teal-400/20 translate-x-20 translate-y-20"></div>
          
          <div className="relative flex items-center gap-5">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-teal-500 blur-xl opacity-60"></div>
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="relative w-24 h-24 object-cover border-4 border-white/30 shadow-2xl"
              />
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-br from-cyan-400 to-teal-500 p-2.5 border-3 border-white/50 shadow-lg">
                <span className="text-xl">📟</span>
              </div>
            </div>
            
            <div className="flex-1">
              <h2 className="text-white mb-2 text-2xl">{user.name}</h2>
              <div className="flex items-center gap-2 text-teal-100 text-sm mb-3">
                <Mail className="w-4 h-4" />
                <span>{user.email}</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-1.5 border border-white/30">
                <div className="w-2 h-2 bg-cyan-300"></div>
                <span className="text-xs text-white font-medium">عضو نشط</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="mb-6">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 border-2 border-teal-600/30 shadow-xl">
          <h3 className="text-white font-bold mb-4 flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
              <span className="text-lg">📟</span>
            </div>
            الإحصائيات
          </h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gradient-to-br from-teal-600 to-teal-700 p-4 text-center border border-teal-500/50 shadow-lg">
              <p className="text-3xl font-bold text-white mb-1">12</p>
              <p className="text-xs text-teal-200">حجز مكتمل</p>
            </div>
            
            <div className="bg-gradient-to-br from-cyan-600 to-cyan-700 p-4 text-center border border-cyan-500/50 shadow-lg">
              <p className="text-3xl font-bold text-white mb-1">4.9</p>
              <p className="text-xs text-cyan-200">التقييم</p>
            </div>
            
            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-4 text-center border border-emerald-500/50 shadow-lg">
              <p className="text-3xl font-bold text-white mb-1">3</p>
              <p className="text-xs text-emerald-200">قيد التنفيذ</p>
            </div>
          </div>
        </div>
      </div>

      {/* Account Section */}
      <div className="mb-6">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-teal-600/30 shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-teal-600 to-cyan-700 p-4">
            <h3 className="text-white font-bold">الحساب</h3>
          </div>
          
          <div className="divide-y divide-teal-600/20">
            <button 
              onClick={onAccountInfo}
              className="w-full p-4 flex items-center justify-between hover:bg-teal-600/10 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <UserCircle className="w-5 h-5 text-white" />
                </div>
                <span className="text-white font-medium">معلومات الحساب</span>
              </div>
              <ChevronLeft className="w-5 h-5 text-teal-400 transform rotate-180 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Support Section */}
      <div className="mb-6">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-teal-600/30 shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-cyan-600 to-teal-700 p-4">
            <h3 className="text-white font-bold">الدعم والمساعدة</h3>
          </div>
          
          <div className="divide-y divide-teal-600/20">
            <button 
              onClick={onHelp}
              className="w-full p-4 flex items-center justify-between hover:bg-teal-600/10 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <HelpCircle className="w-5 h-5 text-white" />
                </div>
                <span className="text-white font-medium">المساعدة والدعم</span>
              </div>
              <ChevronLeft className="w-5 h-5 text-teal-400 transform rotate-180 group-hover:translate-x-1 transition-transform" />
            </button>

            <button 
              onClick={() => window.open('tel:+966500000000')}
              className="w-full p-4 flex items-center justify-between hover:bg-teal-600/10 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div className="text-right">
                  <span className="text-white font-medium block">اتصل بنا</span>
                  <span className="text-teal-300 text-xs">+966 50 000 0000</span>
                </div>
              </div>
              <ChevronLeft className="w-5 h-5 text-teal-400 transform rotate-180 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Legal Section */}
      <div className="mb-6">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-teal-600/30 shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-4">
            <h3 className="text-white font-bold">القانونية والشروط</h3>
          </div>
          
          <div className="divide-y divide-teal-600/20">
            <button 
              onClick={onPrivacy}
              className="w-full p-4 flex items-center justify-between hover:bg-teal-600/10 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="text-white font-medium">سياسة الخصوصية</span>
              </div>
              <ChevronLeft className="w-5 h-5 text-teal-400 transform rotate-180 group-hover:translate-x-1 transition-transform" />
            </button>

            <button 
              onClick={onTerms}
              className="w-full p-4 flex items-center justify-between hover:bg-teal-600/10 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <span className="text-white font-medium">شروط الاستخدام</span>
              </div>
              <ChevronLeft className="w-5 h-5 text-teal-400 transform rotate-180 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* App Info Card */}
      <div className="mb-6">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-teal-600/30 p-5 shadow-xl">
          <h3 className="text-white font-bold mb-4 flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
              <span className="text-lg">📟</span>
            </div>
            معلومات التطبيق
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-teal-600/30">
              <span className="text-sm text-teal-300">الإصدار</span>
              <span className="text-sm text-white font-medium">1.0.0</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-teal-600/30">
              <span className="text-sm text-teal-300">اللغة</span>
              <span className="text-sm text-white font-medium">العربية</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-teal-300">الموقع</span>
              <span className="text-sm text-cyan-400 font-medium">masarlimted.shop</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 mb-6">
        <button
          onClick={onLogout}
          className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white py-4 transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 font-bold border-2 border-teal-500/50"
        >
          <LogOut className="w-5 h-5" />
          <span>تسجيل الخروج</span>
        </button>

        <button
          onClick={onDeleteAccount}
          className="w-full bg-slate-800 hover:bg-red-900 text-teal-300 hover:text-white border-2 border-teal-600/30 hover:border-red-600 py-3 transition-all text-sm font-medium"
        >
          حذف الحساب نهائياً
        </button>
      </div>

      {/* Footer */}
      <div className="text-center">
        <div className="inline-flex items-center gap-3 bg-gradient-to-r from-teal-600/20 to-cyan-600/20 backdrop-blur-sm border-2 border-teal-500/30 px-6 py-3">
          <span className="text-2xl">📟</span>
          <p className="text-sm text-white font-bold">masar limted</p>
        </div>
        <p className="text-xs text-teal-400 mt-3">خدمات تصليح احترافية ⚡ 2026</p>
      </div>
    </div>
  );
}