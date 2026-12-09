import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { 
  ArrowLeft, 
  Calendar, 
  FileText,
  CheckCircle,
  Briefcase,
  Plane,
  Users,
  Building2,
  ShoppingBag,
  Package,
  MapPin,
} from "lucide-react";
import { services } from "../data/services";
import { getCurrentUser } from "../utils/auth";
import { saveBooking, calculatePrice } from "../utils/booking";

const iconMap: Record<string, any> = {
  Briefcase,
  Plane,
  Users,
  Building2,
  ShoppingBag,
};

export function BookingDetailsPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const user = getCurrentUser();
  
  const service = services.find(s => s.id === serviceId);
  
  const [formData, setFormData] = useState({
    date: "",
    quantity: 1,
    address: "",
    notes: "",
  });
  
  const [showConfirmation, setShowConfirmation] = useState(false);
  
  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>الخدمة غير موجودة</p>
      </div>
    );
  }
  
  const Icon = iconMap[service.icon];
  const totalPrice = calculatePrice(service.basePrice, service.pricePerUnit, formData.quantity);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      navigate("/login");
      return;
    }
    
    const booking = saveBooking({
      serviceId: service.id,
      serviceTitle: service.title,
      userId: user.email,
      date: new Date(formData.date).toISOString(),
      duration: formData.quantity,
      address: formData.address,
      notes: formData.notes,
      totalPrice,
      status: "confirmed",
    });
    
    setShowConfirmation(true);
    
    setTimeout(() => {
      navigate("/my-bookings");
    }, 2000);
  };
  
  const quickQuantities = service.unit === "ساعة" ? [2, 4, 6, 8] : [1, 2, 3];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#4338ca] to-[#6366f1] text-white">
        <div className="max-w-md mx-auto px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center mb-4 hover:scale-105 transition-transform"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="flex items-start gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
              {Icon && <Icon className="w-8 h-8 text-white" />}
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-1">{service.title}</h1>
              <p className="text-sm text-indigo-100">{service.description}</p>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="max-w-md mx-auto px-4 py-6 space-y-5">
        {/* Date Selection */}
        <div>
          <div className="bg-white shadow-md rounded-xl p-5 border border-gray-100">
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-3">
              <Calendar className="w-5 h-5 text-[#4338ca]" />
              <span>التاريخ المطلوب</span>
            </label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#4338ca] focus:outline-none text-lg"
            />
          </div>
        </div>

        {/* Duration/Quantity Selection */}
        <div>
          <div className="bg-white shadow-md rounded-xl p-5 border border-gray-100">
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-3">
              <Package className="w-5 h-5 text-[#4338ca]" />
              <span>المدة ({service.unit === "يوم" ? "أيام" : "ساعات"})</span>
            </label>
            
            {/* Quick Select Buttons */}
            <div className="grid grid-cols-4 gap-2 mb-3">
              {quickQuantities.map((qty) => (
                <button
                  key={qty}
                  type="button"
                  onClick={() => setFormData({ ...formData, quantity: qty })}
                  className={`py-3 px-4 rounded-lg font-medium transition-all ${
                    formData.quantity === qty
                      ? "bg-[#4338ca] text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {qty}
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <input
              type="number"
              min="1"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
              className="w-full mt-3 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#4338ca] focus:outline-none"
              placeholder="أو أدخل المدة"
            />
          </div>
        </div>

        {/* Address/Location */}
        <div>
          <div className="bg-white shadow-md rounded-xl p-5 border border-gray-100">
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-3">
              <MapPin className="w-5 h-5 text-[#4338ca]" />
              <span>العنوان / المكان</span>
            </label>
            <textarea
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#4338ca] focus:outline-none resize-none"
              placeholder="أدخل عنوان المكان أو تفاصيل اللقاء..."
            />
          </div>
        </div>

        {/* Additional Notes */}
        <div>
          <div className="bg-white shadow-md rounded-xl p-5 border border-gray-100">
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-3">
              <FileText className="w-5 h-5 text-[#4338ca]" />
              <span>ملاحظات إضافية</span>
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#4338ca] focus:outline-none resize-none"
              placeholder="أي متطلبات أو ملاحظات خاصة..."
            />
          </div>
        </div>

        {/* Features List */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-5 border-2 border-indigo-100">
          <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-[#4338ca]" />
            <span>مميزات الخدمة</span>
          </h3>
          <ul className="space-y-2">
            {service.features.map((feature, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-gray-700">
                <div className="w-1.5 h-1.5 rounded-full bg-[#4338ca]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="sticky bottom-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 pt-4 pb-6 -mx-4 px-4">
          
          {/* Price Summary */}
          <div className="bg-gradient-to-br from-[#4338ca] to-[#6366f1] text-white shadow-xl rounded-xl p-6 mb-4">
            <h3 className="font-bold text-lg mb-4">ملخص السعر</h3>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between items-center pb-3 border-b border-white/20">
                <span className="text-indigo-100">السعر الأساسي</span>
                <span className="font-bold">{service.basePrice} ريال</span>
              </div>
              {formData.quantity > 1 && (
                <div className="flex justify-between items-center pb-3 border-b border-white/20">
                  <span className="text-indigo-100">إضافة ({formData.quantity - 1} {service.unit})</span>
                  <span className="font-bold">{service.pricePerUnit * (formData.quantity - 1)} ريال</span>
                </div>
              )}
              <div className="flex justify-between items-center text-lg pt-2">
                <span className="font-bold">الإجمالي</span>
                <span className="font-bold text-2xl">{totalPrice} ريال</span>
              </div>
            </div>
            
            <button
              type="submit"
              className="w-full bg-white text-[#4338ca] py-4 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-all shadow-lg"
            >
              تأكيد الحجز
            </button>
          </div>
        </div>
      </form>

      {/* Success Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-8 animate-fade-in">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center">
              تم الحجز بنجاح! 🎉
            </h3>
            
            <p className="text-gray-600 text-center mb-6">
              سيتم التواصل معك قريباً لتأكيد التفاصيل
            </p>
            
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-100">
              <p className="text-sm text-gray-700 text-center">
                جاري تحويلك لصفحة الحجوزات...
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}