import { useNavigate } from "react-router";
import { 
  ArrowLeft, 
  FileText, 
  CheckCircle,
  Shield,
  AlertCircle,
  Info
} from "lucide-react";

export function TermsPage() {
  const navigate = useNavigate();
  
  const sections = [
    {
      title: "مقدمة",
      icon: FileText,
      color: "indigo",
      content: [
        "مرحباً بك في تطبيق AMOURI BRIQUES لخدمات المرافقة الشخصية المؤقتة. باستخدامك لهذا التطبيق، فإنك توافق على الالتزام بهذه الشروط والأحكام.",
        "يرجى قراءة هذه الشروط بعناية قبل استخدام خدماتنا. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.",
      ]
    },
    {
      title: "استخدام الخدمة",
      icon: CheckCircle,
      color: "purple",
      content: [
        "يجب أن يكون عمرك 18 عاماً على الأقل لاستخدام خدمات المرافقة الشخصية.",
        "أنت مسؤول عن الحفاظ على سرية معلومات حسابك وكلمة المرور.",
        "أنت توافق على استخدام الخدمة فقط للأغراض القانونية والمشروعة.",
        "يحظر استخدام الخدمة بأي طريقة قد تضر بالتطبيق أو تعطل أو تفرط في تحميل البنية التحتية.",
      ]
    },
    {
      title: "الحجوزات والدفع",
      icon: FileText,
      color: "indigo",
      content: [
        "جميع حجوزات المرافقة تخضع للتوافر وتأكيد من قبل فريقنا.",
        "الأسعار المعروضة قابلة للتغيير دون إشعار مسبق.",
        "يمكنك إلغاء الحجز قبل 48 ساعة من الموعد المحدد دون رسوم إضافية.",
        "الإلغاء بعد بدء الخدمة أو خلال 48 ساعة من الموعد قد يؤدي إلى فرض رسوم إلغاء.",
        "جميع المدفوعات آمنة ومحمية من خلال بوابات الدفع المعتمدة.",
      ]
    },
    {
      title: "الخصوصية وحماية البيانات",
      icon: Shield,
      color: "purple",
      content: [
        "نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية.",
        "المعلومات التي تقدمها تُستخدم فقط لتقديم خدمات المرافقة المطلوبة.",
        "لن نشارك معلوماتك الشخصية مع أطراف ثالثة دون موافقتك إلا لتنفيذ الخدمة.",
        "نستخدم تقنيات التشفير المتقدمة لحماية بياناتك.",
      ]
    },
    {
      title: "المسؤولية",
      icon: AlertCircle,
      color: "indigo",
      content: [
        "نبذل قصارى جهدنا لتوفير مرافقين محترفين ومدربين بأعلى معايير الجودة.",
        "AMOURI BRIQUES غير مسؤولة عن أي أضرار مباشرة أو غير مباشرة ناتجة عن استخدام الخدمة.",
        "المرافقون المقدمون من قبلنا معتمدون ومؤهلون، ولكن المسؤولية المباشرة تقع على الشركة المزودة للخدمة.",
        "في حالة حدوث أي مشكلة، يرجى التواصل مع فريق الدعم الفني على الفور.",
      ]
    },
    {
      title: "تعديل الشروط",
      icon: FileText,
      color: "purple",
      content: [
        "نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت.",
        "سيتم إخطارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال التطبيق.",
        "استمرارك في استخدام الخدمة بعد التعديلات يعني موافقتك على الشروط الجديدة.",
      ]
    },
  ];
  
  const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
    indigo: { bg: "bg-indigo-50", text: "text-[#4338ca]", border: "border-[#4338ca]/30" },
    purple: { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-300" },
  };
  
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
            <h1 className="text-3xl font-bold">الشروط والأحكام</h1>
          </div>
          <p className="text-indigo-100 mt-2">شروط استخدام تطبيق AMOURI BRIQUES</p>
        </div>
      </div>
      
      {/* Last Updated */}
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="bg-white border-2 border-[#4338ca]/20 rounded-xl p-4 shadow-md">
          <p className="text-gray-700 text-center">
            <span className="font-bold text-[#4338ca]">آخر تحديث:</span> 1 فبراير 2026
          </p>
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-md mx-auto px-4 pb-6 space-y-4">
        {sections.map((section, index) => {
          const Icon = section.icon;
          const colors = colorClasses[section.color];
          
          return (
            <div
              key={index}
              className={`bg-white shadow-lg rounded-2xl overflow-hidden border-2 ${colors.border}`}
            >
              <div className={`${colors.bg} p-4 border-b-2 ${colors.border}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${colors.bg} rounded-xl flex items-center justify-center border-2 ${colors.border}`}>
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>
                  <h2 className={`text-xl font-bold ${colors.text}`}>
                    {section.title}
                  </h2>
                </div>
              </div>
              
              <div className="p-4 space-y-3">
                {section.content.map((paragraph, pIndex) => (
                  <p key={pIndex} className="text-gray-700 leading-relaxed">
                    • {paragraph}
                  </p>
                ))}
              </div>
            </div>
          );
        })}
        
        {/* Contact Section */}
        <div className="bg-gradient-to-br from-[#4338ca] to-[#6366f1] text-white shadow-xl rounded-2xl p-6 text-center border-2 border-[#4338ca]">
          <div className="w-12 h-12 mx-auto mb-3 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center shadow-xl border border-white/30">
            <span className="text-3xl">🤝</span>
          </div>
          <h3 className="text-xl font-bold mb-2">لديك أسئلة؟</h3>
          <p className="text-indigo-100 mb-4">
            إذا كان لديك أي استفسار حول الشروط والأحكام، لا تتردد في التواصل معنا
          </p>
          <button
            onClick={() => navigate("/support")}
            className="bg-white text-[#4338ca] px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-lg"
          >
            تواصل معنا
          </button>
        </div>
      </div>
    </div>
  );
}
