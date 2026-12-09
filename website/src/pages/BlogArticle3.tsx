import { useNavigate } from "react-router";
import { ArrowLeft, Calendar, Clock, User, Share2, ExternalLink, CheckCircle, AlertTriangle, Award, TrendingUp } from "lucide-react";

export function BlogArticle3() {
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
            استشارات تقنية
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            كيف تختار الشركة المناسبة لتطوير تطبيقك
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-indigo-100">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <span>فريق HoskaDev</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>5 يناير 2026</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>12 دقيقة للقراءة</span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop"
            alt="اختيار شركة تطوير"
            className="w-full h-96 object-cover"
          />
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              اختيار شركة تطوير البرمجيات المناسبة قد يكون الفرق بين نجاح فكرتك وفشلها. مع وجود آلاف الشركات التي تقدم خدمات تطوير التطبيقات، كيف تختار الشريك المناسب لمشروعك؟ في هذا الدليل الشامل، نشارك خبرتنا في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#4338ca] hover:underline font-bold">HoskaDev</a> لمساعدتك على اتخاذ القرار الصحيح.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">لماذا اختيار الشركة المناسبة مهم؟</h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              قبل أن نتعمق في معايير الاختيار، دعونا نفهم لماذا هذا القرار حاسم جداً. شركة التطوير ليست مجرد مقاول يكتب كوداً، بل شريك استراتيجي يساعدك على:
            </p>

            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-8">
              <li className="leading-relaxed">تحويل فكرتك إلى منتج قابل للتطبيق</li>
              <li className="leading-relaxed">تجنب الأخطاء التقنية المكلفة</li>
              <li className="leading-relaxed">توفير الوقت والمال على المدى الطويل</li>
              <li className="leading-relaxed">الحصول على استشارات تقنية قيمة</li>
              <li className="leading-relaxed">ضمان قابلية التوسع والصيانة</li>
            </ul>

            <div className="bg-red-50 border-r-4 border-red-500 p-6 rounded-lg mb-8">
              <p className="text-gray-800 font-semibold mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                تحذير من تجارب حقيقية:
              </p>
              <p className="text-gray-700">
                في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#4338ca] hover:underline font-bold">HoskaDev</a>، استقبلنا العديد من العملاء الذين دفعوا مبالغ كبيرة لشركات غير موثوقة، فقط ليحصلوا على تطبيق غير قابل للاستخدام أو مليء بالأخطاء. بعضهم اضطر لإعادة بناء التطبيق من الصفر، مما كلفهم ضعف المبلغ والوقت.
              </p>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">المعايير الأساسية لاختيار شركة التطوير</h2>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-10">1. الخبرة والسجل الحافل</h3>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              الخبرة ليست فقط عدد السنوات، بل جودة المشاريع المنجزة. ابحث عن شركة لديها سجل حافل من المشاريع الناجحة في مجالك أو مجالات مشابهة.
            </p>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-8">
              <h4 className="font-bold text-gray-900 mb-3">أسئلة مهمة يجب طرحها:</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>كم عدد المشاريع المشابهة التي أنجزتموها؟</li>
                <li>هل يمكنني رؤية أمثلة من أعمالكم السابقة؟</li>
                <li>هل لديكم تجربة في مجال عملي المحدد؟</li>
                <li>ما هي التقنيات التي تتخصصون فيها؟</li>
              </ul>
            </div>

            <div className="bg-indigo-50 border-r-4 border-[#4338ca] p-6 rounded-lg mb-8">
              <p className="text-gray-800 font-semibold mb-2 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#4338ca]" />
                خبرة HoskaDev:
              </p>
              <p className="text-gray-700">
                في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#4338ca] hover:underline font-bold">HoskaDev</a>، أنجزنا أكثر من 300 مشروع ناجح في مختلف المجالات: التجارة الإلكترونية، التعليم، الصحة، الخدمات المالية، والمزيد. كل مشروع أضاف إلى خبرتنا وعمق فهمنا لاحتياجات السوق.
              </p>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-10">2. الشفافية والتواصل</h3>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              التواصل الفعال هو عصب أي مشروع ناجح. الشركة الجيدة تبقيك على اطلاع دائم بتقدم المشروع، التحديات، والحلول المقترحة.
            </p>

            <div className="space-y-4 mb-8">
              <div className="bg-green-50 border-r-4 border-green-500 p-5 rounded-lg">
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  علامات الشركة الشفافة:
                </h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>تقارير أسبوعية أو نصف أسبوعية عن التقدم</li>
                  <li>استجابة سريعة للرسائل والاستفسارات</li>
                  <li>وضوح في الأسعار والجدول الزمني</li>
                  <li>صراحة حول التحديات والمخاطر</li>
                </ul>
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mb-8">
              في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#4338ca] hover:underline font-bold">HoskaDev</a>، نؤمن بالشفافية الكاملة. نوفر لعملائنا لوحة تحكم مباشرة لمتابعة تقدم المشروع في الوقت الفعلي، ونعقد اجتماعات دورية لمناقشة التطورات والحصول على ملاحظاتهم.
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-10">3. الخبرة التقنية المتنوعة</h3>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              التكنولوجيا تتطور بسرعة. الشركة الجيدة يجب أن تكون على اطلاع بأحدث التقنيات والأدوات، لكن أيضاً تعرف متى تستخدم كل تقنية.
            </p>

            <div className="bg-gray-900 rounded-xl p-6 mb-8">
              <h4 className="text-white font-bold mb-4">تقنيات يجب أن تكون الشركة متمكنة منها:</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-gray-800 p-4 rounded-lg">
                  <p className="text-green-400 font-bold mb-2">تطوير الويب:</p>
                  <p className="text-gray-300">React, Vue, Angular, Node.js, Django, Laravel</p>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg">
                  <p className="text-blue-400 font-bold mb-2">تطوير الموبايل:</p>
                  <p className="text-gray-300">React Native, Flutter, Swift, Kotlin</p>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg">
                  <p className="text-purple-400 font-bold mb-2">قواعد البيانات:</p>
                  <p className="text-gray-300">PostgreSQL, MongoDB, MySQL, Firebase</p>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg">
                  <p className="text-yellow-400 font-bold mb-2">السحابة:</p>
                  <p className="text-gray-300">AWS, Google Cloud, Azure, DigitalOcean</p>
                </div>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-10">4. عملية التطوير المنظمة</h3>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              الشركة الاحترافية تتبع منهجية واضحة في التطوير، سواء كانت Agile أو Scrum أو غيرها. هذا يضمن التسليم في الوقت المحدد وبالجودة المطلوبة.
            </p>

            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200 p-6 rounded-xl mb-8">
              <h4 className="font-bold text-gray-900 mb-4">منهجية HoskaDev في التطوير:</h4>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li className="leading-relaxed"><strong>اكتشاف وتخطيط:</strong> نبدأ بفهم عميق لأهدافك واحتياجاتك</li>
                <li className="leading-relaxed"><strong>تصميم UX/UI:</strong> نصمم واجهات سهلة وجذابة</li>
                <li className="leading-relaxed"><strong>تطوير تدريجي:</strong> نطور على مراحل مع اختبارات مستمرة</li>
                <li className="leading-relaxed"><strong>اختبار شامل:</strong> نختبر كل جزء قبل التسليم</li>
                <li className="leading-relaxed"><strong>إطلاق ودعم:</strong> نساعدك في النشر ونقدم دعماً مستمراً</li>
              </ol>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-10">5. التكلفة والقيمة مقابل المال</h3>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              السعر المنخفض ليس دائماً الخيار الأفضل. ابحث عن القيمة الحقيقية مقابل ما تدفعه. شركة تقدم خدمات شاملة بسعر معقول أفضل من شركة رخيصة تترك لك مشاكل لا تنتهي.
            </p>

            <div className="bg-yellow-50 border-r-4 border-yellow-500 p-6 rounded-lg mb-8">
              <p className="text-gray-800 font-semibold mb-2">⚠️ احذر من:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>الأسعار المنخفضة جداً (غالباً تعني جودة رديئة)</li>
                <li>الوعود غير الواقعية (مثل "سننجز كل شيء في أسبوع")</li>
                <li>عدم وجود عقد واضح يحمي حقوقك</li>
                <li>طلب الدفع الكامل مقدماً</li>
              </ul>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">الأسئلة المهمة التي يجب طرحها</h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              قبل التعاقد مع أي شركة، تأكد من طرح هذه الأسئلة المهمة:
            </p>

            <div className="space-y-4 mb-8">
              <div className="bg-white border-2 border-indigo-100 p-5 rounded-xl hover:shadow-lg transition-shadow">
                <h4 className="font-bold text-[#4338ca] mb-2">1. كم تستغرق عملية التطوير؟</h4>
                <p className="text-gray-700 text-sm">احصل على جدول زمني واقعي ومفصل لكل مرحلة</p>
              </div>

              <div className="bg-white border-2 border-indigo-100 p-5 rounded-xl hover:shadow-lg transition-shadow">
                <h4 className="font-bold text-[#4338ca] mb-2">2. من سيعمل على مشروعي؟</h4>
                <p className="text-gray-700 text-sm">تعرف على الفريق المخصص لمشروعك وخبراتهم</p>
              </div>

              <div className="bg-white border-2 border-indigo-100 p-5 rounded-xl hover:shadow-lg transition-shadow">
                <h4 className="font-bold text-[#4338ca] mb-2">3. ما هي سياسة التعديلات؟</h4>
                <p className="text-gray-700 text-sm">افهم كيف يتم التعامل مع طلبات التعديل وهل هناك تكاليف إضافية</p>
              </div>

              <div className="bg-white border-2 border-indigo-100 p-5 rounded-xl hover:shadow-lg transition-shadow">
                <h4 className="font-bold text-[#4338ca] mb-2">4. هل تقدمون دعماً بعد الإطلاق؟</h4>
                <p className="text-gray-700 text-sm">تأكد من وجود دعم فني وصيانة بعد تسليم المشروع</p>
              </div>

              <div className="bg-white border-2 border-indigo-100 p-5 rounded-xl hover:shadow-lg transition-shadow">
                <h4 className="font-bold text-[#4338ca] mb-2">5. من يملك الكود المصدري؟</h4>
                <p className="text-gray-700 text-sm">تأكد من أن الكود المصدري سيكون ملكاً لك بالكامل</p>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">العلامات الحمراء التي يجب تجنبها</h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              بعض الإشارات تدل على أن الشركة قد لا تكون الخيار المناسب:
            </p>

            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-8">
              <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6" />
                علامات تحذيرية:
              </h4>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">•</span>
                  <span>عدم وجود موقع إلكتروني احترافي أو معرض أعمال</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">•</span>
                  <span>تجاهل أسئلتك أو عدم الرد بوضوح</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">•</span>
                  <span>عدم وجود مراجعات أو تقييمات من عملاء سابقين</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">•</span>
                  <span>الضغط عليك لتوقيع العقد بسرعة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">•</span>
                  <span>عدم الاستعداد للتوقيع على اتفاقية عدم إفشاء (NDA)</span>
                </li>
              </ul>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">لماذا HoskaDev؟</h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              بعد كل هذه المعايير، دعونا نكون صريحين حول لماذا يجب أن تفكر في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#4338ca] hover:underline font-bold">HoskaDev</a> كشريك تقني لمشروعك:
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl border-2 border-indigo-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#4338ca] rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900">خبرة مثبتة</h4>
                </div>
                <p className="text-gray-700 text-sm">أكثر من 300 مشروع ناجح في مختلف المجالات</p>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl border-2 border-indigo-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#4338ca] rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900">فريق محترف</h4>
                </div>
                <p className="text-gray-700 text-sm">مطورون ومصممون معتمدون بأعلى الكفاءات</p>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl border-2 border-indigo-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#4338ca] rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900">شفافية كاملة</h4>
                </div>
                <p className="text-gray-700 text-sm">تقارير دورية ولوحة تحكم لمتابعة تقدم المشروع</p>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl border-2 border-indigo-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#4338ca] rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900">دعم مستمر</h4>
                </div>
                <p className="text-gray-700 text-sm">صيانة ودعم فني حتى بعد إطلاق التطبيق</p>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">الخلاصة</h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              اختيار شركة تطوير البرمجيات المناسبة يتطلب بحثاً دقيقاً وطرح الأسئلة الصحيحة. لا تتسرع في القرار، وتأكد من أن الشركة تفهم رؤيتك ولديها القدرة على تحقيقها.
            </p>

            <p className="text-gray-700 leading-relaxed mb-8">
              في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#4338ca] hover:underline font-bold">HoskaDev</a>، نفخر بكوننا شريكاً موثوقاً لمئات العملاء الذين حولوا أفكارهم إلى منتجات رقمية ناجحة. نحن لا نبني تطبيقات فقط، بل نبني علاقات طويلة الأمد مبنية على الثقة والاحترافية.
            </p>

            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-[#4338ca] rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">ابدأ رحلتك معنا اليوم</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                هل أنت مستعد لتحويل فكرتك إلى واقع؟ فريق <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#4338ca] hover:underline font-bold">HoskaDev</a> جاهز للاستماع إليك ومساعدتك. احصل على استشارة مجانية لمناقشة مشروعك وكيف يمكننا مساعدتك على النجاح.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-[#4338ca] to-[#6366f1] text-white px-8 py-4 rounded-xl font-bold hover:shadow-xl transition-all inline-flex items-center gap-2"
                >
                  تواصل معنا الآن
                  <ExternalLink className="w-5 h-5" />
                </a>
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-[#4338ca] text-[#4338ca] px-8 py-4 rounded-xl font-bold hover:bg-indigo-50 transition-all"
                >
                  اطلع على أعمالنا
                </a>
              </div>
            </div>

            {/* CTA Box */}
            <div className="bg-gradient-to-r from-[#4338ca] to-[#6366f1] rounded-2xl p-8 text-white mt-12">
              <h3 className="text-2xl font-bold mb-4">استشارة مجانية لمشروعك</h3>
              <p className="text-indigo-100 mb-6">
                تحدث مع خبرائنا في HoskaDev واحصل على تقييم شامل لمشروعك وتوصيات مخصصة - بدون أي التزام
              </p>
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#4338ca] px-6 py-3 rounded-xl font-bold hover:shadow-xl transition-all inline-flex items-center gap-2"
              >
                احجز استشارتك المجانية
                <ExternalLink className="w-5 h-5" />
              </a>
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
                شريكك الموثوق في تطوير البرمجيات. نقدم حلولاً تقنية مبتكرة ومخصصة لكل عميل، مع التزام كامل بالجودة والشفافية.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4338ca] hover:underline font-bold inline-flex items-center gap-2"
                >
                  زيارة الموقع
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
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
