export type CategoryKey =
  | "cat_design" | "cat_video" | "cat_dev" | "cat_translate" | "cat_marketing"
  | "cat_voice" | "cat_uiux" | "cat_tutor" | "cat_photo" | "cat_content";

export interface Service {
  id: string;
  title: { en: string; ar: string };
  category: CategoryKey;
  price: number;
  rating: number;
  reviews: number;
  delivery: number;
  seller: string;
  sellerAvatar: string;
  cover: string;
  badge?: "trending" | "new_badge";
}

export interface Seller {
  id: string;
  name: string;
  title: { en: string; ar: string };
  avatar: string;
  rating: number;
  orders: number;
  skills: string[];
  verified: boolean;
}

const img = (seed: string, w = 800, h = 500) =>
  `https://images.unsplash.com/photo-${seed}?w=${w}&h=${h}&fit=crop&auto=format`;

const avatar = (seed: string) =>
  `https://i.pravatar.cc/200?u=${seed}`;

export const categories: { key: CategoryKey; icon: string; gradient: string }[] = [
  { key: "cat_design",    icon: "Palette",      gradient: "from-fuchsia-500 to-rose-500" },
  { key: "cat_dev",       icon: "Code2",        gradient: "from-indigo-500 to-cyan-500" },
  { key: "cat_marketing", icon: "Megaphone",    gradient: "from-amber-500 to-pink-500" },
  { key: "cat_video",     icon: "Clapperboard", gradient: "from-emerald-500 to-teal-500" },
  { key: "cat_voice",     icon: "Mic",          gradient: "from-violet-500 to-indigo-500" },
  { key: "cat_translate", icon: "Languages",    gradient: "from-cyan-500 to-blue-500" },
  { key: "cat_uiux",      icon: "Layers",       gradient: "from-pink-500 to-purple-500" },
  { key: "cat_tutor",     icon: "GraduationCap",gradient: "from-orange-500 to-red-500" },
  { key: "cat_photo",     icon: "Camera",       gradient: "from-sky-500 to-indigo-500" },
  { key: "cat_content",   icon: "PenLine",      gradient: "from-lime-500 to-emerald-500" },
];

export const services: Service[] = [
  { id: "s1", title: { en: "Modern minimal logo & brand identity", ar: "تصميم لوجو وهوية بصرية حديثة" }, category: "cat_design", price: 89, rating: 4.9, reviews: 1284, delivery: 3, seller: "Layla Hassan", sellerAvatar: avatar("layla"), cover: img("1561070791-2526d30994b8"), badge: "trending" },
  { id: "s2", title: { en: "Full-stack Next.js web application", ar: "تطبيق ويب كامل باستخدام Next.js" }, category: "cat_dev", price: 320, rating: 5.0, reviews: 412, delivery: 7, seller: "Karim Saleh", sellerAvatar: avatar("karim"), cover: img("1551434678-e076c223a692"), badge: "trending" },
  { id: "s3", title: { en: "Cinematic short-form video edit", ar: "مونتاج فيديو قصير سينمائي" }, category: "cat_video", price: 145, rating: 4.8, reviews: 678, delivery: 4, seller: "Yara Mansour", sellerAvatar: avatar("yara"), cover: img("1574717024653-61fd2cf4d44d") },
  { id: "s4", title: { en: "SEO-optimized blog articles (1500w)", ar: "مقالات مدوّنة محسّنة للسيو ١٥٠٠ كلمة" }, category: "cat_content", price: 60, rating: 4.7, reviews: 920, delivery: 2, seller: "Omar Tarek", sellerAvatar: avatar("omar"), cover: img("1455390582262-044cdead277a"), badge: "new_badge" },
  { id: "s5", title: { en: "Conversion-focused UI/UX design", ar: "تصميم UI/UX يركّز على التحويلات" }, category: "cat_uiux", price: 220, rating: 4.9, reviews: 503, delivery: 5, seller: "Hana Adel", sellerAvatar: avatar("hana"), cover: img("1559028012-481c04fa702d") },
  { id: "s6", title: { en: "English ⇄ Arabic professional translation", ar: "ترجمة احترافية إنجليزي ⇄ عربي" }, category: "cat_translate", price: 35, rating: 4.9, reviews: 2104, delivery: 1, seller: "Nour Ibrahim", sellerAvatar: avatar("nour"), cover: img("1455390582262-044cdead277a") },
  { id: "s7", title: { en: "Performance ad campaigns (Meta + Google)", ar: "حملات إعلانية أداء (Meta + Google)" }, category: "cat_marketing", price: 180, rating: 4.8, reviews: 367, delivery: 5, seller: "Sami Khaled", sellerAvatar: avatar("sami"), cover: img("1460925895917-afdab827c52f"), badge: "trending" },
  { id: "s8", title: { en: "Warm professional voice over (EN/AR)", ar: "تعليق صوتي احترافي (إنجليزي/عربي)" }, category: "cat_voice", price: 75, rating: 4.9, reviews: 845, delivery: 2, seller: "Tala Rami", sellerAvatar: avatar("tala"), cover: img("1590602847861-f357a9332bbc") },
  { id: "s9", title: { en: "Product photography for e-commerce", ar: "تصوير منتجات للمتاجر الإلكترونية" }, category: "cat_photo", price: 120, rating: 4.8, reviews: 290, delivery: 4, seller: "Ziad Fares", sellerAvatar: avatar("ziad"), cover: img("1521334884684-d80222895322") },
  { id: "s10", title: { en: "1-on-1 React & TypeScript tutoring", ar: "دروس خصوصية React و TypeScript" }, category: "cat_tutor", price: 45, rating: 5.0, reviews: 156, delivery: 1, seller: "Rana Sami", sellerAvatar: avatar("rana"), cover: img("1503676260728-1c00da094a0b"), badge: "new_badge" },
  { id: "s11", title: { en: "Mobile app UI kit — iOS & Android", ar: "حزمة واجهات لتطبيقات iOS و Android" }, category: "cat_uiux", price: 260, rating: 4.9, reviews: 178, delivery: 6, seller: "Hana Adel", sellerAvatar: avatar("hana"), cover: img("1581291518857-4e27b48ff24e") },
  { id: "s12", title: { en: "Animated logo intro for YouTube", ar: "لوجو متحرّك لقناة يوتيوب" }, category: "cat_video", price: 95, rating: 4.7, reviews: 612, delivery: 3, seller: "Yara Mansour", sellerAvatar: avatar("yara"), cover: img("1492691527719-9d1e07e534b4") },
];

export const sellers: Seller[] = [
  { id: "u1", name: "Layla Hassan",  title: { en: "Brand designer & illustrator", ar: "مصممة هوية ورسامة" }, avatar: avatar("layla"), rating: 4.9, orders: 1284, skills: ["Branding", "Illustrator", "Figma"], verified: true },
  { id: "u2", name: "Karim Saleh",   title: { en: "Senior full-stack engineer",   ar: "مطوّر فول-ستاك أول" }, avatar: avatar("karim"), rating: 5.0, orders: 412,  skills: ["React", "Next.js", "Node"],  verified: true },
  { id: "u3", name: "Hana Adel",     title: { en: "Product designer (UI/UX)",     ar: "مصممة منتجات UI/UX" }, avatar: avatar("hana"),  rating: 4.9, orders: 681,  skills: ["Figma", "Webflow", "UX"],     verified: true },
  { id: "u4", name: "Sami Khaled",   title: { en: "Performance marketing lead",   ar: "خبير تسويق أداء" },     avatar: avatar("sami"),  rating: 4.8, orders: 367,  skills: ["Meta Ads", "Google", "SEO"],  verified: true },
];

export const testimonials = [
  { name: "Maya Khoury", role: { en: "Founder, Atlas Studio", ar: "مؤسِّسة، أتلس ستوديو" }, avatar: avatar("maya"), text: { en: "TalentHub helped us launch our entire brand in two weeks. The talent quality is unreal.", ar: "ساعدنا تالنت هَب على إطلاق علامتنا التجارية كاملة خلال أسبوعين. جودة المواهب لا تُصدّق." } },
  { name: "Daniel Park",  role: { en: "CTO, Northwind",       ar: "مدير تقني، نورث ويند" },   avatar: avatar("daniel"), text: { en: "We hired 3 engineers in 4 days. Smoothest freelance experience we've ever had.", ar: "وظّفنا ٣ مهندسين خلال ٤ أيام. أسلس تجربة عمل حر مررنا بها." } },
  { name: "Aisha Rahman", role: { en: "PM, Loop",             ar: "مديرة منتج، لوب" },         avatar: avatar("aisha"),  text: { en: "The dashboards make managing freelancers feel like managing a real product team.", ar: "اللوحات تجعل إدارة المستقلين تبدو وكأنها إدارة فريق منتج حقيقي." } },
];

export const orders = [
  { id: "ORD-1042", service: "s1", buyer: "Maya Khoury",  status: "completed", price: 89,  date: "2026-04-28" },
  { id: "ORD-1043", service: "s2", buyer: "Daniel Park",  status: "active",    price: 320, date: "2026-04-29" },
  { id: "ORD-1044", service: "s5", buyer: "Aisha Rahman", status: "pending",   price: 220, date: "2026-05-01" },
  { id: "ORD-1045", service: "s7", buyer: "Omar Tarek",   status: "completed", price: 180, date: "2026-05-02" },
];
