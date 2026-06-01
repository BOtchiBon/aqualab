import type { ProductCategory } from "./categories";

export type Product = {
  slug: string;
  nameAr: string;
  category: ProductCategory;
  descriptionAr: string;
  shortDescriptionAr: string;
  image: string;
  specs: string[];
  applications: string[];
  externalStoreUrl?: string;
  featured?: boolean;
};

export const products: Product[] = [
  {
    slug: "aqua-clean-pro",
    nameAr: "أكوا كلين برو — منظف متعدد الأسطح",
    category: "home",
    shortDescriptionAr: "منظف مركز للاستخدام المنزلي والمكتبي.",
    descriptionAr:
      "منظف متعدد الأسطح عالي الفعالية يزيل الدهون والأوساخ دون ترك بقايا. مناسب للمطابخ والحمامات والأسطح المختلفة.",
    image:
      "https://images.unsplash.com/photo-1563453392213-326de27fee0a?w=800&q=80",
    specs: ["pH متوازن", "خالي من الفوسفات", "رائحة منعشة خفيفة"],
    applications: ["المطابخ", "الحمامات", "الأسطح الصلبة"],
    featured: true,
  },
  {
    slug: "kitchen-degreaser",
    nameAr: "مزيل دهون المطبخ المركز",
    category: "home",
    shortDescriptionAr: "إزالة فعالة للدهون المستعصية.",
    descriptionAr:
      "تركيبة مركزة لإذابة الدهون الثقيلة في المطابخ المنزلية والتجارية الصغيرة.",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80",
    specs: ["تركيز عالي", "سريع المفعول", "آمن على الفولاذ"],
    applications: ["الشفاطات", "الأسطح الدهنية", "الأواني"],
  },
  {
    slug: "bathroom-sanitizer",
    nameAr: "معقم الحمامات المتقدم",
    category: "home",
    shortDescriptionAr: "تنظيف وتعقيم للحمامات.",
    descriptionAr:
      "يقتل الجراثيم ويمنع تراكم الترسبات الكلسية مع حماية الأسطح السيراميكية.",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&q=80",
    specs: ["مضاد للبكتيريا", "مضاد للفطريات", "رائحة طويلة الأمد"],
    applications: ["المراحيض", "الأحواض", "البلاط"],
  },
  {
    slug: "surface-disinfectant-5l",
    nameAr: "معقم الأسطح الاحترافي — 5 لتر",
    category: "disinfectants",
    shortDescriptionAr: "معقم واسع الطيف للمنشآت.",
    descriptionAr:
      "معقم أسطح بتركيبة طبية المستوى، فعال ضد البكتيريا والفيروسات والفطريات خلال دقائق.",
    image:
      "https://images.unsplash.com/photo-1584433144859-1fc3ab64a957?w=800&q=80",
    specs: ["فعالية 99.9%", "متوافق مع HACCP", "بدون شطف"],
    applications: ["المستشفيات", "المطاعم", "المكاتب"],
    featured: true,
  },
  {
    slug: "hand-sanitizer-gel",
    nameAr: "جل معقم اليدين",
    category: "disinfectants",
    shortDescriptionAr: "معقم يدين سريع الجفاف.",
    descriptionAr:
      "جل معقم لليدين بتركيبة مرطبة لا تسبب جفاف الجلد، مناسب للاستخدام المتكرر.",
    image:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80",
    specs: ["70% كحول", "مرطب للبشرة", "تجفيف سريع"],
    applications: ["المداخل", "المكاتب", "الفنادق"],
  },
  {
    slug: "food-contact-sanitizer",
    nameAr: "معقم ملامسة الأغذية",
    category: "disinfectants",
    shortDescriptionAr: "آمن لأسطح ملامسة الطعام.",
    descriptionAr:
      "معقم معتمد لأسطح إعداد الأغذية دون الحاجة للشطف في التركيزات الموصى بها.",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80",
    specs: ["معتمد غذائياً", "سريع المفعول", "لا يترك طعم"],
    applications: ["المطابخ المركزية", "المطاعم", "مصانع الأغذية"],
  },
  {
    slug: "water-softener-system",
    nameAr: "نظام تليين المياه الصناعي",
    category: "water",
    shortDescriptionAr: "تقليل العسر وتحسين جودة المياه.",
    descriptionAr:
      "نظام متكامل لتليين المياه للمصانع والفنادق، يحمي المعدات من الترسبات.",
    image:
      "https://images.unsplash.com/photo-1548839140-5a941f0e0b9d?w=800&q=80",
    specs: ["سعة قابلة للتخصيص", "تحكم آلي", "صيانة دورية"],
    applications: ["المصانع", "الفنادق", "المغاسل"],
    featured: true,
  },
  {
    slug: "reverse-osmosis-chemicals",
    nameAr: "مواد كيميائية للتناضح العكسي",
    category: "water",
    shortDescriptionAr: "مواد تنظيف وصيانة أنظمة RO.",
    descriptionAr:
      "مجموعة مواد كيميائية لتنظيف الأغشية ومنع الترسبات في محطات التناضح العكسي.",
    image:
      "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80",
    specs: ["مضاد ترسب", "منظف أغشية", "مضاد بكتيري"],
    applications: ["محطات التحلية", "المصانع", "المنشآت الصناعية"],
  },
  {
    slug: "cooling-tower-treatment",
    nameAr: "معالجة أبراج التبريد",
    category: "water",
    shortDescriptionAr: "حماية أبراج التبريد من التآكل والترسب.",
    descriptionAr:
      "برنامج كيميائي متكامل لمعالجة مياه أبراج التبريد وتحسين كفاءة التشغيل.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
    specs: ["مثبط تآكل", "مبيد حيوي", "مضاد ترسب"],
    applications: ["المصانع", "المجمعات", "المباني التجارية"],
  },
  {
    slug: "hotel-linen-detergent",
    nameAr: "منظف المفروشات الفندقي",
    category: "hospitality",
    shortDescriptionAr: "منظف مركز للمغاسل الفندقية.",
    descriptionAr:
      "منظف عالي الأداء للملاءات والمناشف مع الحفاظ على نعومة الأقمشة ولونها.",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a9849d237a?w=800&q=80",
    specs: ["فعال في المياه العسرة", "رائحة فاخرة", "تركيز عالي"],
    applications: ["الفنادق", "المنتجعات", "المغاسل"],
    featured: true,
  },
  {
    slug: "guest-amenity-kit",
    nameAr: "طقم تجهيزات الضيوف",
    category: "hospitality",
    shortDescriptionAr: "منتجات ضيافة للغرف.",
    descriptionAr:
      "مجموعة منتجات ضيافة فاخرة تشمل الشامبو والصابون ومعقم اليدين بعلامة الفندق.",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    specs: ["تخصيص العلامة", "تغليف فاخر", "متوافق بيئياً"],
    applications: ["الفنادق", "الشقق الفندقية", "المنتجعات"],
  },
  {
    slug: "industrial-floor-cleaner",
    nameAr: "منظف الأرضيات الصناعي",
    category: "industrial",
    shortDescriptionAr: "تنظيف أرضيات المصانع والمستودعات.",
    descriptionAr:
      "منظف قلوي مركز لإزالة الزيوت والشحوم من الأرضيات الخرسانية والإيبوكسي.",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
    specs: ["قلوي مركز", "للاستخدام الآلي", "سريع الجفاف"],
    applications: ["المصانع", "المستودعات", "ورش السيارات"],
  },
  {
    slug: "heavy-duty-degreaser",
    nameAr: "مزيل دهون صناعي ثقيل",
    category: "industrial",
    shortDescriptionAr: "للدهون الصناعية المستعصية.",
    descriptionAr:
      "مزيل دهون بتركيبة قوية للمعدات الثقيلة وخطوط الإنتاج.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    specs: ["قابل للتخفيف", "مذيب قوي", "آمن على المعادن"],
    applications: ["المعدات", "خطوط الإنتاج", "ورش الصيانة"],
  },
  {
    slug: "ck-dish-machine-detergent",
    nameAr: "منظف غسالات الصحون المركزية",
    category: "central-kitchen",
    shortDescriptionAr: "للمطابخ المركزية والمطاعم الكبرى.",
    descriptionAr:
      "منظف آلي للأطباق والأواني في غسالات الصحون الصناعية بفعالية عالية.",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80",
    specs: ["للآلات الصناعية", "مضاد للترسب", "HACCP"],
    applications: ["المطابخ المركزية", "المستشفيات", "المطاعم الكبرى"],
    featured: true,
  },
  {
    slug: "ck-sanitizer-rinse",
    nameAr: "مطهر الشطف للمطابخ المركزية",
    category: "central-kitchen",
    shortDescriptionAr: "شطف وتعقيم نهائي للأواني.",
    descriptionAr:
      "محلول مطهر للشطف النهائي في أنظمة غسيل الأواني الآلية.",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80",
    specs: ["مطهر واسع الطيف", "لا يحتاج شطف", "متوافق مع الآلات"],
    applications: ["المطابخ المركزية", "مصانع الأغذية"],
  },
  {
    slug: "drain-maintainer",
    nameAr: "صيانة المصارف والمجاري",
    category: "industrial",
    shortDescriptionAr: "منع انسداد المصارف.",
    descriptionAr:
      "منتج إنزيمي لصيانة المصارف ومنع الروائح والانسداد في المنشآت التجارية.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
    specs: ["إنزيمي", "آمن للأنابيب", "استخدام دوري"],
    applications: ["المطاعم", "الفنادق", "المستشفيات"],
  },
  {
    slug: "glass-cleaner-pro",
    nameAr: "منظف الزجاج الاحترافي",
    category: "home",
    shortDescriptionAr: "لمعان بدون خطوط.",
    descriptionAr:
      "منظف زجاج وأسطح زجاجية يترك لمعاناً كريستالياً دون خطوط أو بقايا.",
    image:
      "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=800&q=80",
    specs: ["سريع التجفيف", "مضاد للضبابية", "آمن على الإطارات"],
    applications: ["الواجهات", "النوافذ", "الزجاج"],
  },
  {
    slug: "laundry-oxi-boost",
    nameAr: "معزز الغسيل بالأكسجين",
    category: "home",
    shortDescriptionAr: "إزالة البقع الصعبة.",
    descriptionAr:
      "معزز غسيل بالأكسجين النشط لإزالة البقع العنيدة وتبييض الأقمشة.",
    image:
      "https://images.unsplash.com/photo-1610557892470-55d9d8b21109?w=800&q=80",
    specs: ["أكسجين نشط", "آمن على الألوان", "بدون كلور"],
    applications: ["الغسيل المنزلي", "المغاسل الصغيرة"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
