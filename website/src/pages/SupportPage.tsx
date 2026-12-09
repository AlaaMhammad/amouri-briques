import { useState } from "react";
import { useNavigate } from "react-router";
import { 
  ArrowLeft, 
  Phone, 
  Mail,
  HelpCircle,
  Clock,
  MessageCircle
} from "lucide-react";

export function SupportPage() {
  const navigate = useNavigate();
  
  const faqs = [
    {
      question: "كيف يمكنني حجز خدمة مرافق شخصي؟",
      answer: "اذهب إلى صفحة الحجز، اختر نوع الخدمة المطلوبة (مرافقة رسمية، سفر، فعاليات، اجتماعات، أو تسوق)، املأ التفاصيل المطلوبة (التاريخ، المدة، المكان، الملاحظات)، ثم أكد الحجز."
    },
    {
      question: "ما هي طرق الدفع المتاحة؟",
      answer: "نقبل جميع طرق الدفع الإلكترونية الرئيسية: بطاقات الائتمان، بطاقات مدى، Apple Pay، وSTC Pay."
    },
    {
      question: "هل المرافقون محترفون؟",
      answer: "نعم، جميع المرافقين لدينا مدربون ومؤهلون بشكل احترافي. يتم اختيارهم بعناية بناءً على خبراتهم ومظهرهم الاحترافي وقدرتهم على التواصل."
    },
    {
      question: "كيف سيتم التواصل مع المرافق؟",
      answer: "سيتم إرسال بيانات التواصل مع المرافق المخصص عبر البريد الإلكتروني والرسائل النصية فور تأكيد الحجز، قبل الموعد بـ 24 ساعة."
    },
    {
      question: "ما هو الحد الأدنى لمدة المرافقة؟",
      answer: "يختلف حسب نوع الخدمة. المرافقة للمناسبات الرسمية والاجتماعات تبدأ من ساعتين، بينما المرافقة للسفر تحسب باليوم (24 ساعة). يمكنك تحديد المدة عند الحجز."
    },
    {
      question: "هل يمكنني إلغاء أو تعديل الحجز؟",
      answer: "نعم، يمكنك إلغاء أو تعديل الحجز قبل 48 ساعة من الموعد المحدد دون أي رسوم إضافية. للتعديلات الأقل من 48 ساعة، يرجى التواصل مع الدعم الفني."
    },
  ];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#4338ca] to-[#6366f1] text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2 mb-4 hover:opacity-80 bg-white/20 backdrop-blur-sm px-3 py-2 rounded-lg"
          >
            <ArrowLeft className="w-5 h-5 transform rotate-180" />
            <span>العودة</span>
          </button>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center shadow-xl">
              <span className="text-3xl">🤝</span>
            </div>
            <h1 className="text-3xl font-bold">المساعدة والدعم</h1>
          </div>
          <p className="text-indigo-100 mt-2">نحن هنا لمساعدتك في أي وقت</p>
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Contact Methods */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border-2 border-[#4338ca]/20">
          <h2 className="text-xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
          
          <div className="space-y-4">
            <a
              href="tel:+966501234567"
              className="flex items-center gap-4 p-4 bg-indigo-50 hover:bg-indigo-100 transition-colors rounded-xl border border-[#4338ca]/20"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#4338ca] to-[#6366f1] rounded-xl flex items-center justify-center shadow-lg">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-right">
                <p className="font-bold text-gray-900">الهاتف</p>
                <p className="text-sm text-[#4338ca]">+966 50 123 4567</p>
              </div>
            </a>
            
            <a
              href="mailto:demo@amouribriques.shop"
              className="flex items-center gap-4 p-4 bg-purple-50 hover:bg-purple-100 transition-colors rounded-xl border border-purple-300"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center shadow-lg">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-right">
                <p className="font-bold text-gray-900">البريد الإلكتروني</p>
                <p className="text-sm text-purple-700">demo@amouribriques.shop</p>
              </div>
            </a>
            
            <div className="flex items-center gap-4 p-4 bg-indigo-50 rounded-xl border border-[#4338ca]/20">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-right">
                <p className="font-bold text-gray-900">ساعات العمل</p>
                <p className="text-sm text-indigo-700">24/7 - نحن متاحون دائما</p>
              </div>
            </div>
            
            <a
              href="https://wa.me/966501234567"
              className="flex items-center gap-4 p-4 bg-green-50 hover:bg-green-100 transition-colors rounded-xl border border-green-300"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-right">
                <p className="font-bold text-gray-900">واتساب</p>
                <p className="text-sm text-green-700">+966 50 123 4567</p>
              </div>
            </a>
          </div>
        </div>
        
        {/* FAQs */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border-2 border-[#4338ca]/20">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-[#4338ca]" />
            <span>الأسئلة الشائعة</span>
          </h2>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group"
              >
                <summary className="flex items-start gap-3 p-4 bg-indigo-50 cursor-pointer hover:bg-indigo-100 transition-colors rounded-xl border border-[#4338ca]/20">
                  <div className="w-6 h-6 bg-[#4338ca] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white font-bold text-sm">{index + 1}</span>
                  </div>
                  <p className="font-bold text-gray-900 flex-1">{faq.question}</p>
                </summary>
                <div className="px-4 py-3 text-gray-700 bg-purple-50 rounded-b-xl mt-1">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
