import { useNavigate } from "react-router";
import { ArrowLeft, Calendar, Clock, User, Share2, ExternalLink } from "lucide-react";

export function BlogArticle1() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-white">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm shadow-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button
              onClick={() => navigate("/blog")}
              className="flex items-center gap-2 text-gray-700 hover:text-[#4338ca] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 transform rotate-180" />
              <span>العودة للمدونة</span>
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

      {/* Article Header */}
      <div className="bg-gradient-to-r from-[#4338ca] to-[#6366f1] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold mb-6">
            تطوير الويب
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            دليل شامل لبناء تطبيقات الويب باستخدام React و TypeScript
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-indigo-100">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <span>فريق HoskaDev</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>15 يناير 2026</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>8 دقائق للقراءة</span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop"
            alt="React و TypeScript"
            className="w-full h-96 object-cover"
          />
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          {/* Introduction */}
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              في عالم تطوير الويب الحديث، أصبح استخدام React مع TypeScript من أكثر التقنيات شيوعاً وفعالية لبناء تطبيقات ويب قوية وقابلة للتطوير. في هذا الدليل الشامل، سنستكشف كيفية البدء في بناء تطبيقات احترافية باستخدام هذه التقنيات المتقدمة.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">لماذا React و TypeScript؟</h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              قبل أن نتعمق في التفاصيل التقنية، دعونا نفهم لماذا يعتبر هذا المزيج قوياً جداً في عالم تطوير الويب. React هي مكتبة JavaScript تم تطويرها بواسطة Facebook وتستخدم لبناء واجهات المستخدم التفاعلية. من جهة أخرى، TypeScript هي لغة برمجة مطورة من قبل Microsoft تضيف نظام أنواع قوياً إلى JavaScript.
            </p>

            <div className="bg-indigo-50 border-r-4 border-[#4338ca] p-6 rounded-lg mb-8">
              <p className="text-gray-800 font-semibold mb-2">💡 نصيحة من خبراء HoskaDev:</p>
              <p className="text-gray-700">
                في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#4338ca] hover:underline font-bold">HoskaDev</a>، نستخدم React مع TypeScript في جميع مشاريعنا الكبيرة. هذا المزيج يساعدنا على تقليل الأخطاء بنسبة تصل إلى 70% ويزيد من سرعة التطوير بشكل ملحوظ.
              </p>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-10">مميزات استخدام React</h3>
            
            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-8">
              <li className="leading-relaxed"><strong>مكونات قابلة لإعادة الاستخدام:</strong> يمكنك بناء مكونات مرة واحدة واستخدامها في أماكن متعددة من التطبيق</li>
              <li className="leading-relaxed"><strong>Virtual DOM:</strong> تحديثات سريعة وفعالة للواجهة دون إعادة تحميل الصفحة بالكامل</li>
              <li className="leading-relaxed"><strong>مجتمع ضخم:</strong> مكتبات وأدوات لا حصر لها تسهل عملية التطوير</li>
              <li className="leading-relaxed"><strong>أداء عالي:</strong> تطبيقات سريعة وسلسة حتى مع كميات كبيرة من البيانات</li>
            </ul>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-10">مميزات TypeScript</h3>
            
            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-8">
              <li className="leading-relaxed"><strong>اكتشاف الأخطاء مبكراً:</strong> يكتشف TypeScript الأخطاء أثناء الكتابة قبل تشغيل البرنامج</li>
              <li className="leading-relaxed"><strong>تجربة تطوير أفضل:</strong> اقتراحات ذكية وتوثيق تلقائي في محرر الأكواد</li>
              <li className="leading-relaxed"><strong>صيانة أسهل:</strong> الكود الموثق ذاتياً يسهل فهمه وصيانته</li>
              <li className="leading-relaxed"><strong>قابلية التطوير:</strong> مثالي للمشاريع الكبيرة والفرق الموزعة</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">البدء في مشروع React + TypeScript</h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              لبدء مشروع جديد باستخدام React و TypeScript، هناك عدة طرق. الطريقة الأكثر شيوعاً هي استخدام أدوات مثل Vite أو Create React App. في هذا الدليل، سنستخدم Vite لأنها أسرع وأكثر حداثة.
            </p>

            <div className="bg-gray-900 rounded-xl p-6 mb-8 overflow-x-auto">
              <code className="text-green-400 font-mono text-sm">
                npm create vite@latest my-app -- --template react-ts<br/>
                cd my-app<br/>
                npm install<br/>
                npm run dev
              </code>
            </div>

            <p className="text-gray-700 leading-relaxed mb-8">
              هذه الأوامر البسيطة تنشئ لك مشروع React كامل مع TypeScript جاهز للبدء. في غضون دقائق، ستكون لديك بيئة تطوير متكاملة!
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">هيكلة المشروع بشكل احترافي</h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              أحد أهم جوانب بناء تطبيق ناجح هو تنظيم الملفات والمجلدات بشكل منطقي. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#4338ca] hover:underline font-bold">HoskaDev</a>، نتبع هيكلة محددة ثبت نجاحها في مئات المشاريع:
            </p>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-8 font-mono text-sm">
              <div className="text-gray-800">
                src/<br/>
                ├── components/     # المكونات القابلة لإعادة الاستخدام<br/>
                ├── pages/          # صفحات التطبيق<br/>
                ├── hooks/          # Custom hooks<br/>
                ├── utils/          # دوال مساعدة<br/>
                ├── types/          # تعريفات TypeScript<br/>
                ├── api/            # طلبات API<br/>
                └── styles/         # ملفات التنسيق
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">كتابة مكونات React مع TypeScript</h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              دعونا نلقي نظرة على مثال عملي لمكون React مكتوب بـ TypeScript. سنقوم بإنشاء مكون بطاقة المستخدم:
            </p>

            <div className="bg-gray-900 rounded-xl p-6 mb-8 overflow-x-auto">
              <code className="text-green-400 font-mono text-sm whitespace-pre">
{`interface UserCardProps {
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

export function UserCard({ name, email, role, avatar }: UserCardProps) {
  return (
    <div className="user-card">
      {avatar && <img src={avatar} alt={name} />}
      <h3>{name}</h3>
      <p>{email}</p>
      <span>{role}</span>
    </div>
  );
}`}
              </code>
            </div>

            <p className="text-gray-700 leading-relaxed mb-8">
              لاحظ كيف قمنا بتعريف واجهة (interface) للخصائص (props). هذا يعطينا اقتراحات ذكية ويمنع الأخطاء عند استخدام المكون.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">إدارة الحالة (State Management)</h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              في التطبيقات المعقدة، إدارة الحالة تصبح تحدياً كبيراً. هناك عدة حلول مثل Redux و MobX و Zustand. في تجربتنا في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#4338ca] hover:underline font-bold">HoskaDev</a>، نفضل استخدام Zustand للمشاريع المتوسطة لأنها بسيطة وفعالة.
            </p>

            <div className="bg-indigo-50 border-r-4 border-[#4338ca] p-6 rounded-lg mb-8">
              <p className="text-gray-800 font-semibold mb-2">📚 موارد إضافية من HoskaDev:</p>
              <p className="text-gray-700 mb-3">
                هل تريد تعلم المزيد عن إدارة الحالة في React؟ تابع مدونتنا على <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#4338ca] hover:underline font-bold">موقع HoskaDev</a> للحصول على دروس تفصيلية ومقالات متقدمة.
              </p>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">التعامل مع API</h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              معظم التطبيقات الحديثة تحتاج للتواصل مع خادم خلفي (Backend). TypeScript يجعل هذا الأمر أكثر أماناً من خلال تعريف أنواع البيانات المتوقعة:
            </p>

            <div className="bg-gray-900 rounded-xl p-6 mb-8 overflow-x-auto">
              <code className="text-green-400 font-mono text-sm whitespace-pre">
{`interface User {
  id: number;
  name: string;
  email: string;
}

async function fetchUsers(): Promise<User[]> {
  const response = await fetch('/api/users');
  const data = await response.json();
  return data;
}`}
              </code>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">أفضل الممارسات</h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              بعد سنوات من الخبرة في تطوير مئات التطبيقات، جمع فريق <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#4338ca] hover:underline font-bold">HoskaDev</a> هذه النصائح الذهبية:
            </p>

            <ol className="list-decimal list-inside space-y-4 text-gray-700 mb-8">
              <li className="leading-relaxed"><strong>استخدم TypeScript Strict Mode:</strong> قد يبدو صعباً في البداية، لكنه يوفر عليك الكثير من المشاكل لاحقاً</li>
              <li className="leading-relaxed"><strong>اكتب مكونات صغيرة ومركزة:</strong> كل مكون يجب أن يقوم بمهمة واحدة فقط</li>
              <li className="leading-relaxed"><strong>استخدم Custom Hooks:</strong> لإعادة استخدام المنطق بين المكونات المختلفة</li>
              <li className="leading-relaxed"><strong>اختبر كودك:</strong> استخدم أدوات مثل Jest و React Testing Library</li>
              <li className="leading-relaxed"><strong>راجع الكود:</strong> المراجعة الجماعية للكود تحسن الجودة بشكل كبير</li>
            </ol>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">الخلاصة</h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              بناء تطبيقات ويب باستخدام React و TypeScript أصبح المعيار الصناعي للتطبيقات الحديثة. المزيج بين قوة React ومرونة TypeScript يوفر بيئة تطوير ممتازة تقلل الأخطاء وتزيد الإنتاجية.
            </p>

            <p className="text-gray-700 leading-relaxed mb-8">
              إذا كنت تبحث عن فريق محترف لمساعدتك في بناء تطبيق الويب القادم، فريق <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#4338ca] hover:underline font-bold">HoskaDev</a> لديه الخبرة والكفاءة لتحويل أفكارك إلى واقع. نحن متخصصون في بناء تطبيقات React و TypeScript عالية الأداء وقابلة للتطوير.
            </p>

            {/* CTA Box */}
            <div className="bg-gradient-to-r from-[#4338ca] to-[#6366f1] rounded-2xl p-8 text-white mt-12">
              <h3 className="text-2xl font-bold mb-4">هل تحتاج إلى مساعدة في مشروعك؟</h3>
              <p className="text-indigo-100 mb-6">
                فريق HoskaDev جاهز لمساعدتك في بناء تطبيق الويب المثالي. احصل على استشارة مجانية اليوم!
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-[#4338ca] px-6 py-3 rounded-xl font-bold hover:shadow-xl transition-all inline-flex items-center gap-2"
                >
                  زيارة موقع HoskaDev
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Share Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">شارك هذا المقال</h3>
            <div className="flex gap-3">
              <button className="w-10 h-10 bg-indigo-100 text-[#4338ca] rounded-lg hover:bg-[#4338ca] hover:text-white transition-colors flex items-center justify-center">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Author Box */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 mt-8 border-2 border-indigo-100">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#4338ca] to-[#6366f1] rounded-full flex items-center justify-center flex-shrink-0">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">فريق HoskaDev</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                فريق من المطورين المحترفين المتخصصين في تطوير تطبيقات الويب والموبايل باستخدام أحدث التقنيات. نقدم حلولاً تقنية مبتكرة للشركات والمؤسسات.
              </p>
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4338ca] hover:underline font-bold inline-flex items-center gap-2"
              >
                تعرف على المزيد
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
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
