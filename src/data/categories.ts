export type ProductCategory =
  | "home"
  | "disinfectants"
  | "water"
  | "hospitality"
  | "industrial"
  | "central-kitchen";

export const productCategories: {
  id: ProductCategory;
  name: string;
  description: string;
  image: string;
}[] = [
  {
    id: "home",
    name: "المنظفات المنزلية",
    description: "منتجات آمنة وفعالة للاستخدام المنزلي اليومي.",
    image:
      "https://images.unsplash.com/photo-1563453392213-326de27fee0a?w=800&q=80",
  },
  {
    id: "disinfectants",
    name: "المعقمات",
    description: "حلول تعقيم متقدمة للأسطح والأيدي والمعدات.",
    image:
      "https://images.unsplash.com/photo-1584433144859-1fc3ab64a957?w=800&q=80",
  },
  {
    id: "water",
    name: "معالجة المياه",
    description: "أنظمة ومواد كيميائية لمعالجة المياه الصناعية والمنزلية.",
    image:
      "https://images.unsplash.com/photo-1548839140-5a941f0e0b9d?w=800&q=80",
  },
  {
    id: "hospitality",
    name: "منتجات الضيافة",
    description: "حلول متخصصة للفنادق والمنتجعات وقطاع الضيافة.",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a9849d237a?w=800&q=80",
  },
  {
    id: "industrial",
    name: "المنظفات الصناعية",
    description: "منظفات ثقيلة للمصانع والمستودعات والورش.",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
  },
  {
    id: "central-kitchen",
    name: "حلول المطابخ المركزية",
    description: "برامج تنظيف وتعقيم للمطابخ المركزية والإنتاج الغذائي.",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80",
  },
];

export function getCategoryName(id: ProductCategory): string {
  return productCategories.find((c) => c.id === id)?.name ?? id;
}
