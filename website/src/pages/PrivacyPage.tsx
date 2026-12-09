import { useNavigate } from "react-router";
import { 
  ArrowLeft, 
  Shield, 
  Lock,
  Eye,
  Database,
  UserCheck,
  FileText,
  Globe,
  Phone,
  Mail
} from "lucide-react";

export function PrivacyPage() {
  const navigate = useNavigate();
  
  const sections = [
    {
      title: "المقدمة",
      icon: Shield,
      color: "indigo",
      content: [
        "في AMOURI BRIQUES، نحن نقدر خصوصيتك ونلتزم بحماية معلوماتك الشخصية.",
        "هذه السياسة توضح كيفية جمع واستخدام وحماية بياناتك عند استخدام تطبيق خدمات المرافقة الشخصية المؤقتة.",
        "باستخدامك للتطبيق، فإنك توافق على جمع واستخدام المعلومات وفقاً لهذه السياسة.",
      ]
    },
    {
      title: "المعلومات التي نجمعها",
      icon: Database,
      color: "purple",
      content: [
        "معلومات الحساب: الاسم، البريد الإلكتروني، رقم الجوال، وكلمة المرور.",
        "معلومات الحجز: تفاصيل الحجوزات، المكان، المدة، ونوع خدمة المرافقة المطلوبة.",
        "معلومات الدفع: تفاصيل الدفع يتم معالجتها عبر بوابات دفع آمنة ومعتمدة.",
        "معلومات الاستخدام: بيانات حول كيفية استخدامك للتطبيق لتحسين خدماتنا.",
      ]
    },
    {
      title: "كيف نستخدم معلوماتك",
      icon: Eye,
      color: "indigo",
      content: [
        "تقديم وتحسين خدمات المرافقة الشخصية المطلوبة بأعلى جودة.",
        "التواصل معك بخصوص الحجوزات والتحديثات المهمة.",
        "معالجة المدفوعات وإدارة حسابك بشكل آمن.",
        "تحسين تجربة المستخدم وتطوير خدمات جديدة.",
        "ضمان الأمان والسلامة لجميع المستخدمين والمرافقين.",
      ]
    },
    {
      title: "مشاركة المعلومات",
      icon: UserCheck,
      color: "purple",
      content: [
        "مقدمو الخدمة: نشارك المعلومات الضرورية مع المرافقين المعتمدين لتنفيذ الخدمة المطلوبة.",
        "بوابات الدفع: معلومات الدفع تُشارك فقط مع مزودي الدفع المعتمدين.",
        "الجهات القانونية: قد نكشف عن المعلومات إذا كان ذلك مطلوباً قانونياً.",
        "لن نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة للأغراض التسويقية.",
      ]
    },
    {
      title: "أمن البيانات",
      icon: Lock,
      color: "indigo",
      content: [
        "نستخدم تقنيات التشفير المتقدمة لحماية بياناتك الشخصية.",
        "جميع المعلومات الحساسة يتم تخزينها بشكل آمن على خوادم محمية.",
        "نتبع أفضل الممارسات الأمنية لمنع الوصول غير المصرح به.",
        "موظفونا ومرافقونا المعتمدون ملزمون بالحفاظ على سرية معلوماتك.",
      ]
    },
    {
      title: "حقوقك",
      icon: FileText,
      color: "purple",
      content: [
        "الوصول: يمكنك الوصول إلى معلوماتك الشخصية وتحديثها في أي وقت.",
        "الحذف: يمكنك طلب حذف حسابك وجميع بياناتك المرتبطة به.",
        "التصحيح: يمكنك تصحيح أي معلومات غير دقيقة في حسابك.",
        "الاعتراض: يمكنك الاعتراض على معالجة بياناتك في حالات معينة.",
        "للمزيد من المعلومات حول حقوقك، يرجى التواصل معنا.",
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
            <h1 className="text-3xl font-bold">سياسة الخصوصية</h1>
          </div>
          <p className="text-indigo-100 mt-2">كيف نحمي بياناتك ونستخدمها</p>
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
        <div className="bg-gradient-to-br from-[#4338ca] to-[#6366f1] text-white shadow-xl rounded-2xl p-6 border-2 border-[#4338ca]">
          <div className="w-12 h-12 mx-auto mb-3 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center shadow-xl border border-white/30">
            <span className="text-3xl">🤝</span>
          </div>
          <h3 className="text-xl font-bold mb-4 text-center">لديك استفسار؟</h3>
          <p className="text-indigo-100 mb-6 text-center">
            إذا كان لديك أي سؤال حول سياسة الخصوصية، تواصل معنا
          </p>
          
          {/* Contact Info */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div className="text-right flex-1">
                <p className="text-xs text-indigo-100 mb-1">الموقع الإلكتروني</p>
                <a 
                  href="https://amouribriques.shop" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-medium text-white hover:text-indigo-100 transition-colors"
                >
                  amouribriques.shop
                </a>
              </div>
            </div>
            
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div className="text-right flex-1">
                <p className="text-xs text-indigo-100 mb-1">رقم الهاتف</p>
                <a 
                  href="tel:+966500000000"
                  className="font-medium text-white hover:text-indigo-100 transition-colors direction-ltr block"
                >
                  +966 50 000 0000
                </a>
              </div>
            </div>
            
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div className="text-right flex-1">
                <p className="text-xs text-indigo-100 mb-1">البريد الإلكتروني</p>
                <a 
                  href="mailto:demo@amouribriques.shop"
                  className="font-medium text-white hover:text-indigo-100 transition-colors"
                >
                  demo@amouribriques.shop
                </a>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => navigate("/support")}
            className="w-full bg-white text-[#4338ca] px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-lg"
          >
            المساعدة والدعم
          </button>
        </div>
      </div>
    </div>
  );
}
