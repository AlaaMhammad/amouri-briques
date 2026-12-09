import { useNavigate } from "react-router";
import { ArrowLeft, Calendar, Clock, ArrowRight, User } from "lucide-react";

export function BlogPage() {
  const navigate = useNavigate();

  const blogPosts = [
    {
      id: "react-typescript-guide",
      title: "دليل شامل لبناء تطبيقات الويب باستخدام React و TypeScript",
      excerpt: "تعرف على كيفية بناء تطبيقات ويب احترافية وقابلة للتطوير باستخدام React و TypeScript. دليل عملي من فريق HoskaDev للمطورين.",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop",
      date: "15 يناير 2026",
      readTime: "8 دقائق",
      author: "فريق HoskaDev",
      category: "تطوير الويب"
    },
    {
      id: "mobile-app-best-practices",
      title: "أفضل الممارسات في تطوير تطبيقات الموبايل",
      excerpt: "اكتشف أهم الممارسات والنصائح لتطوير تطبيقات موبايل ناجحة من خبراء HoskaDev. دليلك الشامل لعالم تطوير التطبيقات.",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop",
      date: "10 يناير 2026",
      readTime: "10 دقائق",
      author: "فريق HoskaDev",
      category: "تطوير التطبيقات"
    },
    {
      id: "choosing-right-development-company",
      title: "كيف تختار الشركة المناسبة لتطوير تطبيقك",
      excerpt: "دليل شامل لاختيار شركة تطوير البرمجيات المناسبة لمشروعك. تعرف على معايير الاختيار والأسئلة المهمة التي يجب طرحها.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
      date: "5 يناير 2026",
      readTime: "12 دقيقة",
      author: "فريق HoskaDev",
      category: "استشارات تقنية"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-white">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-gray-700 hover:text-[#4338ca] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 transform rotate-180" />
              <span>العودة للموقع</span>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#4338ca] to-[#6366f1] rounded-xl flex items-center justify-center">
                <span className="text-2xl">🤝</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#4338ca] to-[#6366f1] bg-clip-text text-transparent">
                AMOURI BRIQUES
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-gradient-to-r from-[#4338ca] to-[#6366f1] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">مدونة AMOURI BRIQUES</h1>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
            مقالات تقنية احترافية حول تطوير البرمجيات والتطبيقات
          </p>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all border-2 border-transparent hover:border-[#4338ca] cursor-pointer"
              onClick={() => navigate(`/blog/${post.id}`)}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-[#4338ca] text-white px-4 py-2 rounded-full text-sm font-bold">
                  {post.category}
                </div>
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-3 leading-tight hover:text-[#4338ca] transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-[#4338ca]" />
                    <span className="text-sm font-bold text-gray-700">{post.author}</span>
                  </div>
                  <button className="flex items-center gap-2 text-[#4338ca] font-bold hover:gap-3 transition-all">
                    اقرأ المزيد
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-gradient-to-r from-[#4338ca] to-[#6366f1] rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">هل تبحث عن شركة تطوير احترافية؟</h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            تواصل مع فريق HoskaDev للحصول على استشارة مجانية حول مشروعك التقني
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://hoskadev.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#4338ca] px-8 py-4 rounded-xl font-bold hover:shadow-2xl transition-all"
            >
              زيارة موقع HoskaDev
            </a>
            <button
              onClick={() => navigate("/")}
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all"
            >
              العودة للرئيسية
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-[#4338ca] to-[#6366f1] rounded-xl flex items-center justify-center">
              <span className="text-2xl">🤝</span>
            </div>
            <span className="text-xl font-bold">AMOURI BRIQUES</span>
          </div>
          <p className="text-gray-400 mb-4">
            © 2026 AMOURI BRIQUES. جميع الحقوق محفوظة.
          </p>
          <p className="text-gray-400">
            تطوير بواسطة{" "}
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
      </footer>
    </div>
  );
}
