export const BRAND = {
  nameAr: "مفروشات الأسعد",
  nameEn: "Al-Assaad Furniture Studio",
  tagline: "استوديو تصنيع الأثاث الفاخر",
  mainWhatsApp: "0989446655",
  valueBadge: "توصيل مجاني",
}

export type Branch = {
  id: number
  name: string
  address: string
  phones: string[]
}

export const BRANCHES: Branch[] = [
  {
    id: 1,
    name: "الفرع الأول — صافيتا",
    address: "طريق طرطوس - صافيتا، جانب مفرق الصناعة، مول مفروشات الأسعد",
    phones: ["0989446649", "0989446643"],
  },
  {
    id: 2,
    name: "الفرع الثاني — طرطوس",
    address:
      "طرطوس، دوار الغمقة (دوار عز الدين)، 300 متر باتجاه البحر جانب شركة أورفا للسجاد",
    phones: ["0989446641", "0989446654"],
  },
  {
    id: 3,
    name: "الفرع الثالث — صافيتا",
    address: "مدينة صافيتا، الحارة الغربية، جانب فرن الرقماني قرب مدرسة البحتري",
    phones: ["0989446651"],
  },
  {
    id: 4,
    name: "الفرع الرابع — ريف طرطوس",
    address: "ريف طرطوس، كرم بيرم",
    phones: [],
  },
]
