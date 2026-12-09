import { Link } from "react-router";
import { Users, Star, TrendingUp, Award, ChevronLeft, Briefcase, Plane, ShoppingBag, Building2, CheckCircle, Clock, ShieldCheck, Handshake } from "lucide-react";
import { getCurrentUser } from "../utils/auth";

export function HomePage() {
  const user = getCurrentUser();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50">
      {/* Premium Header with Glass Effect */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4338ca] via-[#6366f1] to-[#818cf8] opacity-95"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utb3BhY2l0eT0iLjA1IiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-20"></div>
        
        <div className="relative max-w-md mx-auto px-6 py-10">
          {/* Logo and Title */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center shadow-2xl">
                <span className="text-4xl">🤝</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white drop-shadow-lg">AMOURI BRIQUES</h1>
                <p className="text-indigo-50 text-sm">خدمات المرافقة الشخصية المؤقتة</p>
              </div>
            </div>
            <Link to="/profile" className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
              <span className="text-white text-lg font-bold">{user?.name.charAt(0)}</span>
            </Link>
          </div>

          {/* Welcome Card */}
          <div className="bg-white/15 backdrop-blur-2xl rounded-2xl p-6 shadow-2xl border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-indigo-100 text-sm mb-1">مرحباً بك،</p>
                <p className="text-2xl font-bold text-white mb-1">{user?.name}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1 bg-purple-400/20 px-3 py-1 rounded-full">
                    <Star className="w-3 h-3 text-purple-200 fill-purple-200" />
                    <span className="text-xs text-indigo-100 font-semibold">عضو مميز</span>
                  </div>
                </div>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
                <Handshake className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Stats Cards */}
      <div className="max-w-md mx-auto px-6 -mt-8 mb-8 relative z-10">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white shadow-xl rounded-2xl p-5 text-center border border-gray-100 hover:shadow-2xl transition-shadow">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <Star className="w-6 h-6 text-white fill-white" />
            </div>
            <p className="text-3xl font-bold bg-gradient-to-r from-[#4338ca] to-[#818cf8] bg-clip-text text-transparent mb-1">4.9</p>
            <p className="text-xs text-gray-600 font-medium">التقييم</p>
          </div>
          <div className="bg-white shadow-xl rounded-2xl p-5 text-center border border-gray-100 hover:shadow-2xl transition-shadow">
            <div className="w-12 h-12 bg-gradient-to-br from-[#6366f1] to-[#4338ca] rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <p className="text-3xl font-bold bg-gradient-to-r from-[#4338ca] to-[#818cf8] bg-clip-text text-transparent mb-1">800+</p>
            <p className="text-xs text-gray-600 font-medium">عميل سعيد</p>
          </div>
          <div className="bg-white shadow-xl rounded-2xl p-5 text-center border border-gray-100 hover:shadow-2xl transition-shadow">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <Award className="w-6 h-6 text-white" />
            </div>
            <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-1">100%</p>
            <p className="text-xs text-gray-600 font-medium">موثوق</p>
          </div>
        </div>
      </div>

      {/* Premium Quick Actions */}
      <div className="max-w-md mx-auto px-6 mb-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-bold text-gray-900">الإجراءات السريعة</h2>
          <div className="w-1 h-8 bg-gradient-to-b from-[#4338ca] to-transparent rounded-full"></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Link
            to="/booking"
            className="group relative overflow-hidden bg-gradient-to-br from-[#4338ca] via-[#6366f1] to-[#818cf8] text-white p-7 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-[1.02]"
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utb3BhY2l0eT0iLjEiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48L3N2Zz4=')] opacity-30"></div>
            <div className="relative">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-2">طلب مرافق</h3>
              <p className="text-sm text-indigo-50">احجز مرافق شخصي الآن</p>
            </div>
          </Link>

          <Link
            to="/my-bookings"
            className="group relative overflow-hidden bg-white p-7 rounded-2xl shadow-xl hover:shadow-2xl transition-all border-2 border-gray-100 hover:border-[#4338ca]/30 transform hover:scale-[1.02]"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform">
              <TrendingUp className="w-7 h-7 text-[#4338ca]" />
            </div>
            <h3 className="font-bold text-xl mb-2 text-gray-900">حجوزاتي</h3>
            <p className="text-sm text-gray-600">تتبع طلباتك السابقة</p>
          </Link>
        </div>
      </div>

      {/* Popular Services */}
      <div className="max-w-md mx-auto px-6 mb-8">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">الخدمات الشائعة</h2>
            <p className="text-sm text-gray-600 mt-1">الأكثر طلباً من عملائنا</p>
          </div>
          <Link to="/booking" className="bg-[#4338ca] text-white px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 shadow-lg hover:shadow-xl transition-all hover:bg-[#6366f1]">
            <span>الكل</span>
            <ChevronLeft className="w-4 h-4 transform rotate-180" />
          </Link>
        </div>
        
        <div className="space-y-4">
          <Link
            to="/booking/formal-events"
            className="group flex items-center gap-5 bg-white shadow-lg rounded-2xl p-5 hover:shadow-2xl transition-all border border-gray-100 hover:border-[#4338ca]/30 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-100/50 to-transparent -mr-16 -mt-16 rounded-full"></div>
            <div className="relative w-16 h-16 bg-gradient-to-br from-[#4338ca] to-[#6366f1] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
              <Briefcase className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1 relative">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-lg text-gray-900">مرافقة لمناسبات رسمية</h3>
                <div className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-full font-semibold">
                  الأكثر طلباً
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">مرافق محترف للمناسبات الرسمية</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-gray-600">احترافية عالية</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span className="text-xs text-gray-600">مرن بالمواعيد</span>
                </div>
              </div>
            </div>
            <div className="text-left relative">
              <p className="text-xs text-gray-500 mb-1">من</p>
              <p className="text-2xl font-bold bg-gradient-to-r from-[#4338ca] to-[#818cf8] bg-clip-text text-transparent">300</p>
              <p className="text-xs text-gray-600 font-medium">ريال</p>
            </div>
          </Link>

          <Link
            to="/booking/travel-companion"
            className="group flex items-center gap-5 bg-white shadow-lg rounded-2xl p-5 hover:shadow-2xl transition-all border border-gray-100 hover:border-[#4338ca]/30 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100/50 to-transparent -mr-16 -mt-16 rounded-full"></div>
            <div className="relative w-16 h-16 bg-gradient-to-br from-[#6366f1] to-[#818cf8] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
              <Plane className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1 relative">
              <h3 className="font-bold text-lg text-gray-900 mb-1">مرافقة للسفر والرحلات</h3>
              <p className="text-sm text-gray-600 mb-3">مرافق شخصي لرحلاتك ومغامراتك</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-gray-600">متعدد اللغات</span>
                </div>
                <div className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs text-gray-600">راحة وأمان</span>
                </div>
              </div>
            </div>
            <div className="text-left relative">
              <p className="text-xs text-gray-500 mb-1">من</p>
              <p className="text-2xl font-bold bg-gradient-to-r from-[#6366f1] to-[#818cf8] bg-clip-text text-transparent">500</p>
              <p className="text-xs text-gray-600 font-medium">ريال/يوم</p>
            </div>
          </Link>

          <Link
            to="/booking/shopping-entertainment"
            className="group flex items-center gap-5 bg-white shadow-lg rounded-2xl p-5 hover:shadow-2xl transition-all border border-gray-100 hover:border-[#4338ca]/30 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-100/50 to-transparent -mr-16 -mt-16 rounded-full"></div>
            <div className="relative w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
              <ShoppingBag className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1 relative">
              <h3 className="font-bold text-lg text-gray-900 mb-1">مرافقة للتسوق والترفيه</h3>
              <p className="text-sm text-gray-600 mb-3">مرافق ممتع للتسوق والأنشطة</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-gray-600">ودود ومرح</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span className="text-xs text-gray-600">وقت ممتع</span>
                </div>
              </div>
            </div>
            <div className="text-left relative">
              <p className="text-xs text-gray-500 mb-1">من</p>
              <p className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">200</p>
              <p className="text-xs text-gray-600 font-medium">ريال</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="max-w-md mx-auto px-6 pb-8">
        <div className="bg-gradient-to-br from-[#4338ca] to-[#6366f1] text-white shadow-2xl rounded-2xl p-8 border-2 border-[#4338ca]">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-xl rounded-xl mb-4 shadow-xl">
              <Handshake className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">لماذا AMOURI BRIQUES؟</h3>
          </div>
          <p className="text-indigo-100 mb-6 text-sm leading-relaxed">
            نوفر لك أفضل مرافقين شخصيين محترفين ومدربين لجميع المناسبات. سواء كنت بحاجة لمرافق لحضور مناسبة رسمية، رحلة سياحية، أو حتى للتسوق والترفيه - نحن هنا لنجعل تجربتك مميزة واحترافية.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <CheckCircle className="w-6 h-6 text-white mb-2" />
              <p className="text-sm font-semibold text-white">مرافقون محترفون</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <ShieldCheck className="w-6 h-6 text-white mb-2" />
              <p className="text-sm font-semibold text-white">سرية تامة</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <Clock className="w-6 h-6 text-white mb-2" />
              <p className="text-sm font-semibold text-white">متاح 24/7</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <Star className="w-6 h-6 text-white mb-2 fill-white" />
              <p className="text-sm font-semibold text-white">تقييم 4.9+</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
