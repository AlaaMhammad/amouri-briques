import { useState } from "react";
import { Link } from "react-router";
import { 
  ArrowLeft, 
  Calendar, 
  Package, 
  CheckCircle, 
  Clock,
  MapPin,
  FileText,
  Briefcase,
  Plane,
  Users,
  Building2,
  ShoppingBag,
} from "lucide-react";
import { getCurrentUser } from "../utils/auth";
import { getUserBookings } from "../utils/booking";

const statusConfig = {
  all: {
    label: "الكل",
    icon: Package,
    color: "text-[#4338ca]",
    bgColor: "bg-indigo-50",
    borderColor: "border-[#4338ca]/20",
    description: "جميع الحجوزات",
  },
  confirmed: {
    label: "قيد التنفيذ",
    icon: Clock,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    description: "الحجوزات المؤكدة",
  },
  completed: {
    label: "مكتملة",
    icon: CheckCircle,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    description: "الحجوزات المنتهية",
  },
};

const iconMap: Record<string, any> = {
  Briefcase,
  Plane,
  Users,
  Building2,
  ShoppingBag,
};

export function MyBookingsPage() {
  const user = getCurrentUser();
  const [filter, setFilter] = useState<"all" | "confirmed" | "completed">("all");
  
  if (!user) {
    return null;
  }
  
  const allBookings = getUserBookings(user.email);
  
  const filteredBookings = filter === "all" 
    ? allBookings 
    : allBookings.filter(b => b.status === filter);

  const getServiceIcon = (serviceId: string) => {
    const iconName = serviceId.includes("formal") ? "Briefcase" 
                   : serviceId.includes("travel") ? "Plane"
                   : serviceId.includes("social") ? "Users"
                   : serviceId.includes("business") ? "Building2"
                   : "ShoppingBag";
    return iconMap[iconName];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#4338ca] to-[#6366f1] text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-2">
            <Link to="/" className="w-10 h-10 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center hover:scale-105 transition-transform">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold">حجوزاتي</h1>
              <p className="text-sm text-indigo-100">تتبع جميع طلباتك</p>
            </div>
          </div>
          
          {/* Filter Tabs */}
          <div className="flex gap-2 mt-6 overflow-x-auto hide-scrollbar">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                filter === "all"
                  ? "bg-[#4338ca] text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              الكل ({allBookings.length})
            </button>
            <button
              onClick={() => setFilter("confirmed")}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                filter === "confirmed"
                  ? "bg-[#4338ca] text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              قيد التنفيذ ({allBookings.filter(b => b.status === "confirmed").length})
            </button>
            <button
              onClick={() => setFilter("completed")}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                filter === "completed"
                  ? "bg-[#4338ca] text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              مكتملة ({allBookings.filter(b => b.status === "completed").length})
            </button>
          </div>
        </div>
      </div>

      {/* Bookings List */}
      <div className="max-w-md mx-auto px-4 py-6">
        {filteredBookings.length === 0 ? (
          <div className="bg-white shadow-md rounded-xl p-8 text-center border border-gray-100">
            <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-10 h-10 text-[#4338ca]" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {filter === "all" ? "لا توجد حجوزات" : `لا توجد حجوزات ${statusConfig[filter].description}`}
            </h3>
            <p className="text-gray-600 mb-6">
              {filter === "all" ? "ابدأ بحجز خدمة مرافقة الآن" : "لا توجد حجوزات في هذه الفئة"}
            </p>
            <Link
              to="/booking"
              className="inline-block bg-gradient-to-r from-[#4338ca] to-[#6366f1] text-white px-6 py-3 rounded-xl font-medium hover:shadow-xl transition-all shadow-lg"
            >
              استعرض خدماتنا
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => {
              const ServiceIcon = getServiceIcon(booking.serviceId);
              const isCompleted = booking.status === "completed";
              const bookingDate = new Date(booking.date);
              const formattedDate = bookingDate.toLocaleDateString("ar-SA", {
                year: "numeric",
                month: "long",
                day: "numeric",
              });

              return (
                <div
                  key={booking.id}
                  className="bg-white shadow-lg rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all"
                >
                  {/* Status Bar */}
                  <div className={`h-2 ${isCompleted ? "bg-gradient-to-r from-green-400 to-green-600" : "bg-gradient-to-r from-[#4338ca] to-[#6366f1]"}`}></div>
                  
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-14 h-14 ${isCompleted ? "bg-gradient-to-br from-green-400 to-green-600" : "bg-gradient-to-br from-[#4338ca] to-[#6366f1]"} rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                        <ServiceIcon className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-1">
                          <h3 className="font-bold text-lg text-gray-900">{booking.serviceTitle}</h3>
                          <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            isCompleted 
                              ? "bg-green-100 text-green-700" 
                              : "bg-blue-100 text-blue-700"
                          }`}>
                            {isCompleted ? "مكتمل" : "قيد التنفيذ"}
                          </div>
                        </div>
                        <p className="text-xs text-gray-500">رقم الحجز: {booking.id}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mb-4">
                      <div className="bg-gradient-to-r from-indigo-50 to-transparent border-r-4 border-[#4338ca] p-3 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <Calendar className="w-4 h-4 text-[#4338ca]" />
                          <span className="text-xs text-gray-500 font-medium">التاريخ</span>
                        </div>
                        <p className="font-bold text-gray-900 text-sm">{formattedDate}</p>
                      </div>

                      <div className="bg-gradient-to-r from-purple-50 to-transparent border-r-4 border-purple-400 p-3 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <Clock className="w-4 h-4 text-purple-600" />
                          <span className="text-xs text-gray-500 font-medium">المدة</span>
                        </div>
                        <p className="font-bold text-gray-900 text-sm">
                          {booking.duration >= 24 
                            ? `${booking.duration / 24} ${booking.duration / 24 === 1 ? 'يوم' : 'أيام'}` 
                            : `${booking.duration} ${booking.duration === 1 ? 'ساعة' : 'ساعات'}`}
                        </p>
                      </div>

                      <div className="bg-gradient-to-r from-blue-50 to-transparent border-r-4 border-blue-400 p-3 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <MapPin className="w-4 h-4 text-blue-600" />
                          <span className="text-xs text-gray-500 font-medium">المكان</span>
                        </div>
                        <p className="text-sm text-gray-700">{booking.address}</p>
                      </div>

                      {booking.notes && (
                        <div className="bg-gradient-to-r from-amber-50 to-transparent border-r-4 border-amber-400 p-3 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <FileText className="w-4 h-4 text-amber-600" />
                            <span className="text-xs text-gray-500 font-medium">ملاحظات</span>
                          </div>
                          <p className="text-sm text-gray-700">{booking.notes}</p>
                        </div>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Package className="w-4 h-4 text-gray-400" />
                          <span className="text-xs text-gray-500 font-medium">التكلفة الإجمالية</span>
                        </div>
                        <p className="font-bold text-[#4338ca] text-xl">
                          {booking.totalPrice} ريال
                        </p>
                      </div>
                      
                      {!isCompleted && (
                        <Link
                          to="/support"
                          className="bg-gradient-to-r from-[#4338ca] to-[#6366f1] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
                        >
                          تواصل معنا
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}