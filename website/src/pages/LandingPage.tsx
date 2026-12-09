import { useState } from "react";
import { useNavigate } from "react-router";
import { 
  Sparkles, 
  Shield, 
  Clock, 
  Star,
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Send,
  Download,
  Users,
  Award,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Menu,
  X
} from "lucide-react";

export function LandingPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);

  const reviews = [
    {
      name: "عبدالله المالكي",
      role: "رجل أعمال",
      image: "https://i.pravatar.cc/150?img=12",
      rating: 5,
      text: "خدمة مرافقة احترافية للغاية! استخدمت التطبيق لحضور مؤتمر دولي والمرافق كان في قمة الاحترافية. أنصح به بشدة لرجال الأعمال."
    },
    {
      name: "سارة أحمد",
      role: "مديرة مشاريع",
      image: "https://i.pravatar.cc/150?img=45",
      rating: 5,
      text: "تجربة رائعة! حجزت مرافق لحفل زفاف وكانت الخدمة أكثر من ممتازة. التط��يق سهل الاستخدام والأسعار منافسة جداً."
    },
    {
      name: "محمد الشمري",
      role: "مستثمر",
      image: "https://i.pravatar.cc/150?img=33",
      rating: 5,
      text: "استخدمت AMOURI BRIQUES لرحلة عمل إلى دبي. المرافق كان محترفاً ويتحدث الإنجليزية بطلاقة. خدمة تستحق خمس نجوم!"
    },
    {
      name: "نورة العتيبي",
      role: "طبيبة",
      image: "https://i.pravatar.cc/150?img=47",
      rating: 5,
      text: "خدمة ممتازة للمناسبات الرسمية. حجزت مرافق لحفل توقيع اتفاقية وكانت التجربة فوق التوقعات. شكراً AMOURI BRIQUES!"
    }
  ];

  const features = [
    {
      icon: Users,
      title: "مرافقون محترفون",
      description: "جميع المرافقين معتمدون ومدربون على أعلى مستوى من الاحترافية"
    },
    {
      icon: Shield,
      title: "أمان وخصوصية",
      description: "نضمن لك خصوصية تامة وحماية كاملة لبياناتك الشخصية"
    },
    {
      icon: Clock,
      title: "خدمة 24/7",
      description: "متاحون على مدار الساعة لتلبية احتياجاتك في أي وقت"
    },
    {
      icon: Award,
      title: "جودة مضمونة",
      description: "نلتزم بتقديم أعلى معايير الجودة في خدمات المرافقة"
    }
  ];

  const stats = [
    { number: "5000+", label: "عميل راضٍ" },
    { number: "15000+", label: "حجز ناجح" },
    { number: "98%", label: "نسبة الرضا" },
    { number: "24/7", label: "دعم متواصل" }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("شكراً لتواصلك معنا! سنرد عليك في أقرب وقت ممكن.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#4338ca] to-[#6366f1] rounded-xl flex items-center justify-center">
                <span className="text-2xl">🤝</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#4338ca] to-[#6366f1] bg-clip-text text-transparent">
                AMOURI BRIQUES
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection("home")} className="text-gray-700 hover:text-[#4338ca] transition-colors">الرئيسية</button>
              <button onClick={() => scrollToSection("features")} className="text-gray-700 hover:text-[#4338ca] transition-colors">المميزات</button>
              <button onClick={() => scrollToSection("reviews")} className="text-gray-700 hover:text-[#4338ca] transition-colors">التقييمات</button>
              <button onClick={() => navigate("/blog")} className="text-gray-700 hover:text-[#4338ca] transition-colors">المدونة</button>
              <button onClick={() => scrollToSection("contact")} className="text-gray-700 hover:text-[#4338ca] transition-colors">تواصل معنا</button>
              <button
                onClick={() => navigate("/login")}
                className="bg-gradient-to-r from-[#4338ca] to-[#6366f1] text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all"
              >
                تسجيل الدخول
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 space-y-3">
              <button onClick={() => scrollToSection("home")} className="block w-full text-right text-gray-700 hover:text-[#4338ca] py-2">الرئيسية</button>
              <button onClick={() => scrollToSection("features")} className="block w-full text-right text-gray-700 hover:text-[#4338ca] py-2">المميزات</button>
              <button onClick={() => scrollToSection("reviews")} className="block w-full text-right text-gray-700 hover:text-[#4338ca] py-2">التقييمات</button>
              <button onClick={() => navigate("/blog")} className="block w-full text-right text-gray-700 hover:text-[#4338ca] py-2">المدونة</button>
              <button onClick={() => scrollToSection("contact")} className="block w-full text-right text-gray-700 hover:text-[#4338ca] py-2">تواصل معنا</button>
              <button
                onClick={() => navigate("/login")}
                className="w-full bg-gradient-to-r from-[#4338ca] to-[#6366f1] text-white px-6 py-2 rounded-lg"
              >
                تسجيل الدخول
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 bg-gradient-to-br from-indigo-50 via-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-indigo-100 text-[#4338ca] px-4 py-2 rounded-full text-sm font-bold">
                🤝 المرافقة الشخصية المحترفة
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                خدمات المرافقة
                <span className="block bg-gradient-to-r from-[#4338ca] to-[#6366f1] bg-clip-text text-transparent">
                  الشخصية المؤقتة
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                احصل على مرافق محترف لمناسباتك الرسمية، رحلات العمل، الفعاليات الاجتماعية، وأكثر. خدمة موثوقة وآمنة على مدار الساعة.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => navigate("/register")}
                  className="bg-gradient-to-r from-[#4338ca] to-[#6366f1] text-white px-8 py-4 rounded-xl font-bold hover:shadow-xl transition-all flex items-center gap-2"
                >
                  ابدأ الآن
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => scrollToSection("features")}
                  className="border-2 border-[#4338ca] text-[#4338ca] px-8 py-4 rounded-xl font-bold hover:bg-indigo-50 transition-all"
                >
                  اعرف المزيد
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-[#4338ca] to-[#6366f1] rounded-3xl p-8 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop"
                  alt="Professional companion service"
                  className="rounded-2xl w-full"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">موثوق ومعتمد</p>
                    <p className="text-sm text-gray-600">5000+ عميل راضٍ</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gradient-to-r from-[#4338ca] to-[#6366f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-indigo-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">لماذا AMOURI BRIQUES؟</h2>
            <p className="text-xl text-gray-600">نقدم أفضل خدمات المرافقة الشخصية في المملكة</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl hover:shadow-xl transition-all border-2 border-transparent hover:border-[#4338ca]"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#4338ca] to-[#6366f1] rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600">اكتشف تجارب عملائنا مع خدماتنا</p>
          </div>
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
              <div className="flex flex-col items-center text-center">
                <img
                  src={reviews[currentReview].image}
                  alt={reviews[currentReview].name}
                  className="w-24 h-24 rounded-full mb-6 border-4 border-indigo-100"
                />
                <div className="flex gap-1 mb-4">
                  {[...Array(reviews[currentReview].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-xl text-gray-700 mb-6 leading-relaxed max-w-2xl">
                  "{reviews[currentReview].text}"
                </p>
                <h4 className="text-xl font-bold text-gray-900">{reviews[currentReview].name}</h4>
                <p className="text-gray-600">{reviews[currentReview].role}</p>
              </div>
            </div>
            
            {/* Navigation Buttons */}
            <button
              onClick={() => setCurrentReview((currentReview - 1 + reviews.length) % reviews.length)}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white w-12 h-12 rounded-full shadow-xl flex items-center justify-center hover:bg-indigo-50 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-[#4338ca]" />
            </button>
            <button
              onClick={() => setCurrentReview((currentReview + 1) % reviews.length)}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white w-12 h-12 rounded-full shadow-xl flex items-center justify-center hover:bg-indigo-50 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-[#4338ca]" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentReview(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentReview ? "bg-[#4338ca] w-8" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 bg-gradient-to-r from-[#4338ca] to-[#6366f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">حمّل التطبيق الآن</h2>
          <p className="text-xl text-indigo-100 mb-12 max-w-2xl mx-auto">
            احصل على تجربة أفضل مع تطبيقنا على الجوال. متاح الآن على App Store و Google Play
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="#"
              className="bg-white text-gray-900 px-8 py-4 rounded-xl font-bold hover:shadow-2xl transition-all flex items-center gap-3"
            >
              <Download className="w-6 h-6" />
              <div className="text-right">
                <div className="text-xs text-gray-600">حمّل من</div>
                <div className="text-lg font-bold">App Store</div>
              </div>
            </a>
            <a
              href="#"
              className="bg-white text-gray-900 px-8 py-4 rounded-xl font-bold hover:shadow-2xl transition-all flex items-center gap-3"
            >
              <Download className="w-6 h-6" />
              <div className="text-right">
                <div className="text-xs text-gray-600">حمّل من</div>
                <div className="text-lg font-bold">Google Play</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
            <p className="text-xl text-gray-600">نحن هنا للإجابة على جميع استفساراتك</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">أرسل لنا رسالة</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2 font-bold">الاسم</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#4338ca] focus:outline-none"
                    placeholder="أدخل اسمك"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-bold">البريد الإلكتروني</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#4338ca] focus:outline-none"
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-bold">رقم الجوال</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#4338ca] focus:outline-none"
                    placeholder="+966 50 000 0000"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-bold">الرسالة</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#4338ca] focus:outline-none resize-none"
                    placeholder="اكتب رسالتك هنا..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#4338ca] to-[#6366f1] text-white py-4 rounded-xl font-bold hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  إرسال الرسالة
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-indigo-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#4338ca] to-[#6366f1] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">البريد الإلكتروني</h4>
                    <a href="mailto:demo@amouribriques.shop" className="text-[#4338ca] hover:underline">
                      demo@amouribriques.shop
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-indigo-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#4338ca] to-[#6366f1] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">الهاتف</h4>
                    <a href="tel:+966501234567" className="text-[#4338ca] hover:underline">
                      +966 50 123 4567
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-indigo-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#4338ca] to-[#6366f1] rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">العنوان</h4>
                    <p className="text-gray-600">
                      المملكة العربية السعودية<br />
                      الرياض - حي الملك فهد
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#4338ca] to-[#6366f1] p-6 rounded-2xl text-white">
                <h4 className="font-bold mb-4">ساعات العمل</h4>
                <p className="text-indigo-100">
                  متاحون على مدار الساعة<br />
                  24/7 - طوال أيام الأسبوع
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#4338ca] to-[#6366f1] rounded-xl flex items-center justify-center">
                  <span className="text-2xl">🤝</span>
                </div>
                <span className="text-xl font-bold">AMOURI BRIQUES</span>
              </div>
              <p className="text-gray-400">
                خدمات المرافقة الشخصية المؤقتة الأولى في المملكة
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <div className="space-y-2">
                <button onClick={() => scrollToSection("home")} className="block text-gray-400 hover:text-white transition-colors">الرئيسية</button>
                <button onClick={() => scrollToSection("features")} className="block text-gray-400 hover:text-white transition-colors">المميزات</button>
                <button onClick={() => navigate("/blog")} className="block text-gray-400 hover:text-white transition-colors">المدونة</button>
                <button onClick={() => navigate("/terms")} className="block text-gray-400 hover:text-white transition-colors">الشروط والأحكام</button>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">الخدمات</h4>
              <div className="space-y-2">
                <p className="text-gray-400">مرافقة للمناسبات الرسمية</p>
                <p className="text-gray-400">مرافقة للسفر والرحلات</p>
                <p className="text-gray-400">مرافقة للفعاليات الاجتماعية</p>
                <p className="text-gray-400">مرافقة للاجتماعات</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <div className="space-y-2">
                <p className="text-gray-400">demo@amouribriques.shop</p>
                <p className="text-gray-400">+966 50 123 4567</p>
                <p className="text-gray-400">الرياض، المملكة العربية السعودية</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              © 2026 AMOURI BRIQUES. جميع الحقوق محفوظة. | تطوير بواسطة{" "}
              <a 
                href="https://hoskadev.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#6366f1] hover:text-[#4338ca] transition-colors font-bold"
              >
                HoskaDev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
