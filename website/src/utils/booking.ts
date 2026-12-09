export interface Booking {
  id: string;
  serviceId: string;
  serviceTitle: string;
  userId: string;
  date: string;
  duration: number; // in hours
  address: string;
  notes: string;
  totalPrice: number;
  status: "confirmed" | "completed";
  createdAt: string;
}

export const saveBooking = (booking: Omit<Booking, "id" | "createdAt">): Booking => {
  const bookings = getBookings();
  const newBooking: Booking = {
    ...booking,
    id: `BK${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    createdAt: new Date().toISOString(),
  };
  
  bookings.push(newBooking);
  localStorage.setItem("bookings", JSON.stringify(bookings));
  
  return newBooking;
};

export const getBookings = (): Booking[] => {
  const bookingsStr = localStorage.getItem("bookings");
  return bookingsStr ? JSON.parse(bookingsStr) : [];
};

export const getUserBookings = (userId: string): Booking[] => {
  return getBookings().filter(b => b.userId === userId);
};

export const getBookingById = (id: string): Booking | null => {
  const bookings = getBookings();
  return bookings.find(b => b.id === id) || null;
};

export const updateBookingStatus = (
  id: string,
  status: Booking["status"]
): void => {
  const bookings = getBookings();
  const booking = bookings.find(b => b.id === id);
  if (booking) {
    booking.status = status;
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }
};

export const calculatePrice = (
  basePrice: number,
  pricePerUnit: number,
  quantity: number
): number => {
  return basePrice + (pricePerUnit * (quantity - 1));
};

// Sample bookings for demonstration
export const initializeSampleBookings = (userEmail: string): void => {
  // Clear all old bookings and start fresh
  localStorage.removeItem("bookings");
  
  const sampleBookings: Omit<Booking, "id" | "createdAt">[] = [
    {
      serviceId: "formal-events",
      serviceTitle: "مرافقة لحفل عشاء رسمي",
      userId: userEmail,
      date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 5,
      address: "فندق فورسيزونز الرياض - القاعة الملكية، الطابق الخامس",
      notes: "حفل عشاء رسمي مع وفد دبلوماسي. زي رسمي (بدلة داكنة). الحضور 8:00 مساءً",
      totalPrice: 900,
      status: "confirmed",
    },
    {
      serviceId: "business-meetings",
      serviceTitle: "مرافقة لاجتماع مع مستثمرين",
      userId: userEmail,
      date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 4,
      address: "برج الفيصلية، الدور 42 - غرفة الاجتماعات الرئيسية",
      notes: "اجتماع هام مع مستثمرين من الإمارات. مطلوب مرافق محترف يجيد الإنجليزية",
      totalPrice: 950,
      status: "confirmed",
    },
    {
      serviceId: "travel-companion",
      serviceTitle: "مرافقة لرحلة عمل إلى القاهرة",
      userId: userEmail,
      date: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 96, // 4 أيام
      address: "القاهرة، مصر - رحلة عمل 4 أيام تشمل اجتماعات ومعارض تجارية",
      notes: "رحلة عمل لحضور معرض تجاري دولي. مرافق يجيد العربية والإنجليزية، خبرة في المعارض",
      totalPrice: 3200,
      status: "confirmed",
    },
    {
      serviceId: "social-events",
      serviceTitle: "مرافقة لحفل خطوبة",
      userId: userEmail,
      date: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 5,
      address: "قصر الضيافة، جدة - حي الروضة",
      notes: "حفل خطوبة في جو عائلي. مرافق بمظهر أنيق وشخصية اجتماعية لطيفة",
      totalPrice: 850,
      status: "confirmed",
    },
    {
      serviceId: "shopping-entertainment",
      serviceTitle: "مرافقة لجولة تسوق فاخرة",
      userId: userEmail,
      date: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 6,
      address: "طريق الملك فهد - محلات فاخرة (Gucci, LV, Dior)",
      notes: "جولة تسوق لشراء هدايا فاخرة. مرافق ذو ذوق رفيع وخبرة في الأزياء الراقية",
      totalPrice: 800,
      status: "confirmed",
    },
    {
      serviceId: "formal-events",
      serviceTitle: "مرافقة لحفل توقيع اتفاقية",
      userId: userEmail,
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 3,
      address: "مركز الملك عبدالله المالي، الرياض - برج 2",
      notes: "حضور حفل توقيع اتفاقية استراتيجية. تمت المرافقة بنجاح، احترافية ممتازة ✓",
      totalPrice: 700,
      status: "completed",
    },
    {
      serviceId: "travel-companion",
      serviceTitle: "مرافقة لرحلة سياحية - دبي",
      userId: userEmail,
      date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 48, // يومين
      address: "دبي، الإمارات - برج خليفة، مول دبي، جميرا بيتش",
      notes: "رحلة سياحية رائعة! المرافق كان ممتازاً وساعدني في كل التفاصيل. أنصح به بشدة ⭐⭐⭐⭐⭐",
      totalPrice: 1600,
      status: "completed",
    },
    {
      serviceId: "business-meetings",
      serviceTitle: "مرافقة لمؤتمر صحفي",
      userId: userEmail,
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 3,
      address: "فندق هيلتون الرياض - قاعة المؤتمرات الكبرى",
      notes: "مؤتمر صحفي لإطلاق منتج جديد. خدمة احترافية للغاية، شكراً على الالتزام بالمواعيد",
      totalPrice: 750,
      status: "completed",
    },
  ];
  
  // Save sample bookings
  sampleBookings.forEach(booking => saveBooking(booking));
};