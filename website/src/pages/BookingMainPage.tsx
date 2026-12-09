import { Link, useNavigate } from "react-router";
import { ArrowRight } from "lucide-react";
import { services } from "../data/services";
import { Briefcase, Plane, Users, Building2, ShoppingBag } from "lucide-react";

const iconMap: Record<string, any> = {
  Briefcase,
  Plane,
  Users,
  Building2,
  ShoppingBag,
};

export function BookingMainPage() {
  const navigate = useNavigate();

  // ألوان مميزة لكل خدمة
  const serviceColors = [
    "from-[#4338ca] to-[#6366f1]",      // مرافقة رسمية
    "from-[#6366f1] to-[#818cf8]",      // سفر ورحلات
    "from-indigo-600 to-purple-600",    // فعاليات اجتماعية
    "from-purple-600 to-pink-600",      // اجتماعات عمل
    "from-[#818cf8] to-purple-400",     // تسوق وترفيه
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#4338ca] to-[#6366f1] text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center hover:scale-105 transition-transform"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold">خدماتنا</h1>
              <p className="text-sm text-indigo-100">اختر الخدمة المناسبة لك</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-md mx-auto px-4 py-6 space-y-4">
        {services.map((service, index) => {
          const Icon = iconMap[service.icon];
          return (
            <Link
              key={service.id}
              to={`/booking/${service.id}`}
              className="group block"
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${serviceColors[index]}`}></div>
                
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    {/* Service Icon */}
                    <div className="absolute top-4 right-4 w-14 h-14 bg-white/95 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
                      {Icon && <Icon className="w-7 h-7 text-[#4338ca]" />}
                    </div>

                    <div className="flex-1 mt-16">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        {service.description}
                      </p>

                      {/* Features */}
                      <div className="space-y-2 mb-4">
                        {service.features.slice(0, 3).map((feature, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-sm text-gray-700"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-[#4338ca]" />
                            <span className="text-xs">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Price */}
                      <div className={`inline-flex items-baseline gap-2 bg-gradient-to-r ${serviceColors[index]} text-white px-4 py-2 rounded-xl shadow-md`}>
                        <span className="text-2xl font-bold">{service.basePrice}</span>
                        <span className="text-sm">ريال</span>
                        {service.pricePerUnit > 0 && (
                          <span className="text-xs opacity-90">+ {service.pricePerUnit} ريال/{service.unit}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button className={`w-full bg-gradient-to-r ${serviceColors[index]} text-white py-3 rounded-xl font-semibold group-hover:shadow-lg transition-all`}>
                    احجز الآن
                  </button>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
