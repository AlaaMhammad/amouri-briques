import { User } from '../App';
import { useState } from 'react';
import { ChevronRight, Camera, User as UserIcon, Mail, Phone, Save, Shield, Zap, MapPin, Calendar } from 'lucide-react';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    photoURL: user.photoURL,
    phone: '+966 50 123 4567',
    city: 'الرياض، المملكة العربية السعودية',
    birthDate: ''
  });

  const avatarOptions = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
  ];

  const handleImageSelect = (imageUrl: string) => {
    setFormData({ ...formData, photoURL: imageUrl });
    setShowImagePicker(false);
  };

  const handleSave = () => {
    const updatedUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: formData.photoURL
    };
    onUpdateUser(updatedUser);
    onBack();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-teal-600 to-cyan-700 p-6 shadow-2xl mb-6">
        <button
          onClick={onBack}
          className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-all"
        >
          <ChevronRight className="w-5 h-5" />
          رجوع
        </button>
        
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/30">
            <UserIcon className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-white font-bold text-xl mb-1">معلومات الحساب</h2>
            <p className="text-teal-100 text-sm">قم بتحديث بياناتك الشخصية</p>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-4">
        {/* Profile Photo Section */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-teal-600/30 p-6 shadow-xl">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <label className="text-white font-medium">الصورة الشخصية</label>
          </div>
          
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-400 to-cyan-600 blur-xl opacity-60"></div>
              <img 
                src={formData.photoURL} 
                alt={formData.name}
                className="relative w-24 h-24 border-4 border-white/30 object-cover shadow-2xl"
              />
              <button
                onClick={() => setShowImagePicker(!showImagePicker)}
                className="absolute -bottom-2 -right-2 bg-gradient-to-br from-cyan-500 to-teal-600 p-2.5 border-3 border-white/50 shadow-lg hover:scale-110 transition-all"
              >
                <Camera className="w-4 h-4 text-white" />
              </button>
            </div>
            
            {showImagePicker && (
              <div className="w-full animate-fade-in">
                <p className="text-sm text-teal-300 mb-3 text-center">اختر صورة جديدة</p>
                <div className="grid grid-cols-4 gap-3">
                  {avatarOptions.map((url, index) => (
                    <button
                      key={index}
                      onClick={() => handleImageSelect(url)}
                      className="hover:scale-110 transition-transform"
                    >
                      <img 
                        src={url} 
                        alt={`Avatar ${index + 1}`}
                        className="w-full h-full border-2 border-teal-600/50 hover:border-teal-400 transition-all"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Name Field */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-teal-600/30 p-6 shadow-xl">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
              <UserIcon className="w-5 h-5 text-white" />
            </div>
            <label className="text-white font-medium">الاسم الكامل</label>
          </div>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-slate-700/50 py-4 px-4 border-2 border-teal-600/30 focus:border-teal-500 focus:outline-none text-white placeholder-teal-300/50"
            placeholder="أدخل اسمك الكامل"
          />
        </div>

        {/* Email Field */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-cyan-600/30 p-6 shadow-xl">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <label className="text-white font-medium">البريد الإلكتروني</label>
          </div>
          <input
            type="email"
            value={formData.email}
            disabled
            className="w-full bg-slate-700/30 py-4 px-4 border-2 border-slate-600/50 text-teal-300/70 cursor-not-allowed"
          />
          <div className="flex items-center gap-2 mt-3 bg-cyan-900/30 border border-cyan-600/30 p-3">
            <Shield className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            <p className="text-xs text-cyan-300">البريد الإلكتروني لا يمكن تغييره لأسباب أمنية</p>
          </div>
        </div>

        {/* Phone Field - NEW DESIGN */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-teal-600/30 shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-teal-600 to-cyan-700 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <label className="text-white font-bold">رقم الجوال</label>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-3 py-1 border border-white/30">
              <span className="text-xs text-white font-medium">مطلوب</span>
            </div>
          </div>
          <div className="p-4 bg-gradient-to-br from-teal-900/20 to-cyan-900/20">
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+966 5XX XXX XXX"
              className="w-full bg-slate-700/50 py-4 px-4 border-2 border-teal-600/30 focus:border-teal-500 focus:outline-none text-white text-lg font-medium placeholder-teal-300/50"
            />
          </div>
        </div>

        {/* City Field - NEW DESIGN */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-emerald-600/30 shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <label className="text-white font-bold">المدينة</label>
            </div>
          </div>
          <div className="p-4 bg-gradient-to-br from-emerald-900/20 to-teal-900/20">
            <input
              type="text"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full bg-slate-700/50 py-4 px-4 border-2 border-emerald-600/30 focus:border-emerald-500 focus:outline-none text-white text-lg font-medium placeholder-emerald-300/50"
              placeholder="المدينة، البلد"
            />
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white py-5 transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 border-2 border-teal-500/50 font-bold text-lg"
        >
          <Save className="w-6 h-6" />
          <span>حفظ التغييرات</span>
        </button>

        {/* Security Note */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-2 border-cyan-600/30 p-5 shadow-xl">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-white font-medium mb-1">أمان معلوماتك</p>
              <p className="text-xs text-teal-300">
                جميع بياناتك محفوظة بشكل آمن ولن يتم مشاركتها مع أي أطراف خارجية. نحن ملتزمون بحماية خصوصيتك.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gradient-to-br from-teal-600 to-teal-700 p-4 text-center border border-teal-500/50 shadow-lg">
            <span className="text-3xl mx-auto mb-2 block">📟</span>
            <p className="text-xs text-teal-200">عضو منذ</p>
            <p className="text-white font-bold text-sm">2026</p>
          </div>
          <div className="bg-gradient-to-br from-cyan-600 to-cyan-700 p-4 text-center border border-cyan-500/50 shadow-lg">
            <UserIcon className="w-6 h-6 text-white mx-auto mb-2" />
            <p className="text-xs text-cyan-200">الحالة</p>
            <p className="text-white font-bold text-sm">نشط</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-4 text-center border border-emerald-500/50 shadow-lg">
            <Shield className="w-6 h-6 text-white mx-auto mb-2" />
            <p className="text-xs text-emerald-200">موثق</p>
            <p className="text-white font-bold text-sm">✓</p>
          </div>
        </div>
      </div>
    </div>
  );
}