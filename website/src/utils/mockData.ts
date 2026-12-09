import { Booking } from "./booking";

// Create demo bookings for the demo account
export const createDemoBookings = (userId: string): Booking[] => {
  const today = new Date();
  const bookings: Booking[] = [
    {
      id: "BK1001",
      serviceId: "formal-events",
      serviceTitle: "مرافقة لحفل عشاء رسمي",
      userId: userId,
      date: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 5,
      address: "فندق فورسيزونز الرياض - القاعة الملكية، الطابق الخامس",
      notes: "حفل عشاء رسمي مع وفد دبلوماسي. زي رسمي (بدلة داكنة). الحضور 8:00 مساءً",
      totalPrice: 900,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1002",
      serviceId: "business-meetings",
      serviceTitle: "مرافقة لاجتماع مع مستثمرين",
      userId: userId,
      date: new Date(today.getTime() + 4 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 4,
      address: "برج الفيصلية، الدور 42 - غرفة الاجتماعات الرئيسية",
      notes: "اجتماع هام مع مستثمرين من الإمارات. مطلوب مرافق محترف يجيد الإنجليزية",
      totalPrice: 950,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1003",
      serviceId: "travel-companion",
      serviceTitle: "مرافقة لرحلة عمل إلى القاهرة",
      userId: userId,
      date: new Date(today.getTime() + 20 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 96, // 4 أيام
      address: "القاهرة، مصر - رحلة عمل 4 أيام تشمل اجتماعات ومعارض تجارية",
      notes: "رحلة عمل لحضور معرض تجاري دولي. مرافق يجيد العربية والإنجليزية، خبرة في المعارض",
      totalPrice: 3200,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1004",
      serviceId: "social-events",
      serviceTitle: "مرافقة لحفل خطوبة",
      userId: userId,
      date: new Date(today.getTime() + 12 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 5,
      address: "قصر الضيافة، جدة - حي الروضة",
      notes: "حفل خطوبة في جو عائلي. مرافق بمظهر أنيق وشخصية اجتماعية لطيفة",
      totalPrice: 850,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1005",
      serviceId: "shopping-entertainment",
      serviceTitle: "مرافقة لجولة تسوق فاخرة",
      userId: userId,
      date: new Date(today.getTime() + 8 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 6,
      address: "طريق الملك فهد - محلات فاخرة (Gucci, LV, Dior)",
      notes: "جولة تسوق لشراء هدايا فاخرة. مرافق ذو ذوق رفيع وخبرة في الأزياء الراقية",
      totalPrice: 800,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1006",
      serviceId: "formal-events",
      serviceTitle: "مرافقة لحفل توقيع اتفاقية",
      userId: userId,
      date: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 3,
      address: "مركز الملك عبدالله المالي، الرياض - برج 2",
      notes: "حضور حفل توقيع اتفاقية استراتيجية. تمت المرافقة بنجاح، احترافية ممتازة ✓",
      totalPrice: 700,
      status: "completed",
      createdAt: new Date(today.getTime() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1007",
      serviceId: "travel-companion",
      serviceTitle: "مرافقة لرحلة سياحية - دبي",
      userId: userId,
      date: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 48, // يومين
      address: "دبي، الإمارات - برج خليفة، مول دبي، جميرا بيتش",
      notes: "رحلة سياحية رائعة! المرافق كان ممتازاً وساعدني في كل التفاصيل. أنصح به بشدة ⭐⭐⭐⭐⭐",
      totalPrice: 1600,
      status: "completed",
      createdAt: new Date(today.getTime() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1008",
      serviceId: "business-meetings",
      serviceTitle: "مرافقة لمؤتمر صحفي",
      userId: userId,
      date: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 3,
      address: "فندق هيلتون الرياض - قاعة المؤتمرات الكبرى",
      notes: "مؤتمر صحفي لإطلاق منتج جديد. خدمة احترافية للغاية، شكراً على الالتزام بالمواعيد",
      totalPrice: 750,
      status: "completed",
      createdAt: new Date(today.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1009",
      serviceId: "social-events",
      serviceTitle: "مرافقة لحفل زفاف فاخر",
      userId: userId,
      date: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 6,
      address: "قاعة الماسة للاحتفالات، جدة - حي الياسمين",
      notes: "حفل زفاف راقي جداً. المرافق كان مثالياً في التعامل وأنيقاً ⭐⭐⭐⭐⭐",
      totalPrice: 1000,
      status: "completed",
      createdAt: new Date(today.getTime() - 18 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1010",
      serviceId: "formal-events",
      serviceTitle: "مرافقة لحفل تدشين مشروع",
      userId: userId,
      date: new Date(today.getTime() + 15 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 4,
      address: "مركز الملك فهد الثقافي، الرياض - القاعة الكبرى",
      notes: "حفل تدشين مشروع استثماري ضخم. مطلوب مرافق بمظهر احترافي راقي",
      totalPrice: 850,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    },
    {
      id: "BK1011",
      serviceId: "shopping-entertainment",
      serviceTitle: "مرافقة لجولة ترفيهية",
      userId: userId,
      date: new Date(today.getTime() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 4,
      address: "بوليفارد الرياض - جولة ترفيهية ومطاعم",
      notes: "جولة ترفيهية ممتعة في بوليفارد. المرافق كان لطيفاً وخفيف الظل",
      totalPrice: 650,
      status: "completed",
      createdAt: new Date(today.getTime() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1012",
      serviceId: "business-meetings",
      serviceTitle: "مرافقة لعشاء عمل",
      userId: userId,
      date: new Date(today.getTime() + 6 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 3,
      address: "مطعم نجد، الرياض - عشاء عمل مع شركاء تجاريين",
      notes: "عشاء عمل مع شركاء من الكويت. مطلوب مرافق يجيد اللغة الإنجليزية",
      totalPrice: 875,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  return bookings;
};

export const initializeDemoData = (userId: string): void => {
  // Always create fresh demo bookings for demo account
  if (userId === "demo@amouribriques.shop") {
    const demoBookings = createDemoBookings(userId);
    localStorage.setItem("bookings", JSON.stringify(demoBookings));
  } else {
    // For new users, check if bookings exist
    const existingBookings = localStorage.getItem("bookings");
    if (!existingBookings || existingBookings === "[]") {
      const demoBookings = createDemoBookings(userId);
      localStorage.setItem("bookings", JSON.stringify(demoBookings));
    }
  }
};
