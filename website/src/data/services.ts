export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  basePrice: number;
  pricePerUnit: number;
  unit: string;
  image: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: "formal-events",
    title: "مرافقة لمناسبات رسمية",
    description: "مرافق محترف للمناسبات الرسمية والاجتماعات الهامة",
    icon: "Briefcase",
    basePrice: 300,
    pricePerUnit: 150,
    unit: "ساعة",
    image: "professional companion formal event",
    features: [
      "مرافقون محترفون ومدربون",
      "مظهر أنيق ولائق",
      "إتيكيت راقي",
      "سرية تامة",
    ],
  },
  {
    id: "travel-companion",
    title: "مرافقة للسفر والرحلات",
    description: "مرافق شخصي مؤقت لرحلاتك ومغامراتك",
    icon: "Plane",
    basePrice: 500,
    pricePerUnit: 500,
    unit: "يوم",
    image: "travel companion guide tour",
    features: [
      "مرافق متعدد اللغات",
      "خبرة في السفر والسياحة",
      "مساعدة في الترتيبات",
      "راحة وأمان",
    ],
  },
  {
    id: "social-events",
    title: "مرافقة للفعاليات الاجتماعية",
    description: "مرافقة للحفلات والمناسبات الاجتماعية",
    icon: "Users",
    basePrice: 250,
    pricePerUnit: 125,
    unit: "ساعة",
    image: "social companion party event",
    features: [
      "شخصية اجتماعية ممتعة",
      "مرونة في التعامل",
      "مظهر جذاب",
      "احترافية عالية",
    ],
  },
  {
    id: "business-meetings",
    title: "مرافقة للاجتماعات",
    description: "مرافق احترافي لاجتماعات العمل والمؤتمرات",
    icon: "Building2",
    basePrice: 350,
    pricePerUnit: 175,
    unit: "ساعة",
    image: "business companion meeting professional",
    features: [
      "مرافق بمظهر احترافي",
      "خبرة في بيئة الأعمال",
      "لباقة في التعامل",
      "سرية مطلقة",
    ],
  },
  {
    id: "shopping-entertainment",
    title: "مرافقة للتسوق والترفيه",
    description: "مرافق ممتع للتسوق والأنشطة الترفيهية",
    icon: "ShoppingBag",
    basePrice: 200,
    pricePerUnit: 100,
    unit: "ساعة",
    image: "shopping companion entertainment guide",
    features: [
      "مرافق ودود ومرح",
      "معرفة بأفضل الأماكن",
      "مساعدة في الاختيارات",
      "وقت ممتع ومريح",
    ],
  },
];
