import { useNavigate, Link } from "react-router";
import { 
  User, 
  Mail, 
  LogOut, 
  Phone,
  MapPin,
  HelpCircle,
  FileText,
  Star,
  ChevronLeft,
  Trash2,
  Shield,
  Crown,
  Calendar,
  Award,
  Sparkles,
  Settings
} from "lucide-react";
import { getCurrentUser, logout, deleteAccount } from "../utils/auth";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";

export function ProfilePage() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  
  const handleDeleteAccount = () => {
    setShowDeleteConfirm(true);
  };
  
  const confirmDelete = () => {
    const success = deleteAccount();
    if (success) {
      navigate("/login");
    }
  };
  
  if (!user) {
    return null;
  }
  
  const menuItems = [
    {
      icon: User,
      label: "معلومات الحساب",
      description: "عرض وتعديل البيانات الشخصية",
      color: "from-[#4338ca] to-[#6366f1]",
      bgColor: "bg-indigo-50",
      action: () => navigate("/app/account-info"),
    },
    {
      icon: Shield,
      label: "سياسة الخصوصية",
      description: "كيف نحمي بياناتك ونستخدمها",
      color: "from-[#6366f1] to-[#818cf8]",
      bgColor: "bg-purple-50",
      action: () => navigate("/app/privacy"),
    },
    {
      icon: HelpCircle,
      label: "المساعدة والدعم",
      description: "تواصل معنا للحصول على المساعدة",
      color: "from-indigo-600 to-purple-600",
      bgColor: "bg-indigo-50",
      action: () => navigate("/app/support"),
    },
    {
      icon: FileText,
      label: "الشروط والأحكام",
      description: "اطلع على شروط الخدمة",
      color: "from-purple-600 to-pink-600",
      bgColor: "bg-purple-50",
      action: () => navigate("/app/terms"),
    },
  ];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50">
      {/* Premium Header with Gradient */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4338ca] via-[#6366f1] to-[#818cf8]"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utb3BhY2l0eT0iLjA1IiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-20"></div>
        
        <div className="relative max-w-md mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🤝</span>
              </div>
              <h1 className="text-2xl font-bold text-white drop-shadow-lg">الملف الشخصي</h1>
            </div>
            <Link to="/account-info" className="w-10 h-10 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
              <Settings className="w-5 h-5 text-white" />
            </Link>
          </div>
        </div>
      </div>
      
      {/* Premium Profile Card */}
      <div className="max-w-md mx-auto px-6 -mt-12 mb-6 relative z-10">
        <div className="bg-white shadow-2xl rounded-2xl p-8 border border-gray-100">
          {/* VIP Badge */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#4338ca] to-[#6366f1] text-white px-6 py-2 rounded-full shadow-lg flex items-center gap-2">
            <Crown className="w-4 h-4 fill-white" />
            <span className="text-sm font-bold">عضو VIP</span>
          </div>

          <div className="flex items-center gap-5 mb-6 mt-4">
            <div className="relative">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gradient-to-br from-[#4338ca] to-[#6366f1] shadow-xl flex-shrink-0">
                <ImageWithFallback
                  src={user.picture}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
                <Star className="w-4 h-4 text-white fill-white" />
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">
                {user.name}
              </h2>
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{user.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-gradient-to-r from-[#4338ca] to-[#6366f1] px-3 py-1 rounded-full shadow-md">
                  <Sparkles className="w-3 h-3 text-white" />
                  <span className="text-xs text-white font-bold">نقاط: 2,450</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Premium Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 text-center border border-[#4338ca]/20 shadow-sm">
              <div className="w-10 h-10 bg-gradient-to-br from-[#4338ca] to-[#6366f1] rounded-xl flex items-center justify-center mx-auto mb-2 shadow-lg">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <p className="text-2xl font-bold bg-gradient-to-r from-[#4338ca] to-[#6366f1] bg-clip-text text-transparent">12</p>
              <p className="text-xs text-gray-600 font-medium">حجوزات</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 text-center border border-[#6366f1]/20 shadow-sm">
              <div className="w-10 h-10 bg-gradient-to-br from-[#6366f1] to-[#818cf8] rounded-xl flex items-center justify-center mx-auto mb-2 shadow-lg">
                <Star className="w-5 h-5 text-white fill-white" />
              </div>
              <p className="text-2xl font-bold bg-gradient-to-r from-[#6366f1] to-[#818cf8] bg-clip-text text-transparent">4.9</p>
              <p className="text-xs text-gray-600 font-medium">التقييم</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-4 text-center border border-purple-300 shadow-sm">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-lg">
                <Award className="w-5 h-5 text-white" />
              </div>
              <p className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">VIP</p>
              <p className="text-xs text-gray-600 font-medium">المستوى</p>
            </div>
          </div>
          
          {/* Contact Info with Premium Design */}
          <div className="space-y-3 pt-6 border-t-2 border-gray-100">
            <div className="flex items-center gap-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border border-[#4338ca]/20">
              <div className="w-12 h-12 bg-gradient-to-br from-[#4338ca] to-[#6366f1] rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1">رقم الجوال</p>
                <p className="font-bold text-gray-900">{user.phone}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4 border border-[#6366f1]/20">
              <div className="w-12 h-12 bg-gradient-to-br from-[#6366f1] to-[#818cf8] rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1">المدينة</p>
                <p className="font-bold text-gray-900">الرياض، المملكة العربية السعودية</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Premium Menu Items */}
      <div className="max-w-md mx-auto px-6 pb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">الإعدادات والمعلومات</h3>
        <div className="space-y-3">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                onClick={item.action}
                className="w-full group flex items-center gap-4 bg-white rounded-xl p-5 shadow-lg hover:shadow-xl transition-all border border-gray-100 hover:border-[#4338ca]/30"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 text-right">
                  <p className="font-bold text-gray-900 mb-1">{item.label}</p>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
                <ChevronLeft className="w-5 h-5 text-gray-400 flex-shrink-0 transform rotate-180 group-hover:translate-x-1 transition-transform" />
              </button>
            );
          })}
        </div>
        
        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full mt-6 bg-gradient-to-r from-red-500 to-red-600 text-white py-5 rounded-xl font-bold flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl transition-all hover:from-red-600 hover:to-red-700 transform hover:scale-[1.02]"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-lg">تسجيل الخروج</span>
        </button>
        
        {/* Delete Account Button */}
        <button
          onClick={handleDeleteAccount}
          className="w-full mt-3 bg-white border-2 border-red-200 text-red-600 rounded-xl py-4 font-semibold flex items-center justify-center gap-2 hover:bg-red-50 hover:border-red-300 transition-all shadow-md"
        >
          <Trash2 className="w-5 h-5" />
          <span>حذف الحساب</span>
        </button>
        
        {/* App Version */}
        <div className="mt-8 text-center bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="w-12 h-12 bg-gradient-to-br from-[#4338ca] to-[#6366f1] rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
            <span className="text-3xl">🤝</span>
          </div>
          <p className="text-lg font-bold text-gray-900">AMOURI BRIQUES</p>
          <p className="text-sm text-gray-600 mt-1">خدمات المرافقة الشخصية المؤقتة</p>
          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-xs text-gray-500">الإصدار 1.0.0</p>
          </div>
        </div>
      </div>
      
      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-8 animate-fade-in border border-gray-200">
            <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
              <Trash2 className="w-10 h-10 text-white" />
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center">
              تأكيد حذف الحساب
            </h3>
            
            <p className="text-gray-600 text-center mb-8 leading-relaxed">
              هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن استرجاعها.
            </p>
            
            <div className="space-y-3">
              <button
                onClick={confirmDelete}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-4 rounded-xl font-bold shadow-xl hover:shadow-2xl transition-all hover:from-red-700 hover:to-red-800"
              >
                نعم، احذف الحساب
              </button>
              
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="w-full bg-gray-100 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-200 transition-colors"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}