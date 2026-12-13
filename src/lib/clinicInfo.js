/** Official clinic details — single source of truth for UI, i18n sync, SEO, and scripts. */
export const CLINIC_NAME = "Noori Roohani Homeo Clinic";

/** Canonical public site URL (no trailing slash). Override at build with VITE_SITE_URL. */
export const SITE_URL = "https://nooriroohanihomeoclinic.com";

export const CLINIC_ADDRESS_EN =
  "Plot No. CI-05, Moon Arcade, Flat, Sector L-1, Makkah Hotel, Chai Chowrangi, Surjani Town, Karachi, Pakistan.";

export const CLINIC_ADDRESS_UR =
  "پلاٹ نمبر CI-05، مون آرکیڈ، فلیٹ، سیکٹر L-1، مکہ ہوٹل، چائے چورنگی، سرجانی ٹاؤن، کراچی، پاکستان۔";

export const CLINIC_BRANCH_LIAQUATABAD_ADDRESS_EN = "Liaquatabad Town, Karachi, Pakistan";
export const CLINIC_BRANCH_LIAQUATABAD_ADDRESS_UR = "لیاقت آباد ٹاؤن، کراچی، پاکستان";

export const CLINIC_HOURS_LIAQUATABAD_EN = "6:00 PM – 9:00 PM";
export const CLINIC_HOURS_LIAQUATABAD_UR = "شام 6–9 بجے";
export const CLINIC_HOURS_SURJANI_EN = "7:00 PM – 9:00 PM";
export const CLINIC_HOURS_SURJANI_UR = "شام 7–9 بجے";

/** Day-by-day clinic hours (English). */
export const CLINIC_HOURS_DAYS_EN = [
  { day: "Sunday", hours: `Liaquatabad — ${CLINIC_HOURS_LIAQUATABAD_EN}` },
  { day: "Monday", hours: `Surjani — ${CLINIC_HOURS_SURJANI_EN}` },
  { day: "Tuesday", hours: "Closed" },
  { day: "Wednesday", hours: `Liaquatabad — ${CLINIC_HOURS_LIAQUATABAD_EN}` },
  { day: "Thursday", hours: `Surjani — ${CLINIC_HOURS_SURJANI_EN}` },
  { day: "Friday", hours: "Closed" },
  { day: "Saturday", hours: "Closed" },
];

export const CLINIC_HOURS_DAYS_UR = [
  { day: "اتوار", hours: `لیاقت آباد — ${CLINIC_HOURS_LIAQUATABAD_UR}` },
  { day: "پیر", hours: `سرجانی — ${CLINIC_HOURS_SURJANI_UR}` },
  { day: "منگل", hours: "بند" },
  { day: "بدھ", hours: `لیاقت آباد — ${CLINIC_HOURS_LIAQUATABAD_UR}` },
  { day: "جمعرات", hours: `سرجانی — ${CLINIC_HOURS_SURJANI_UR}` },
  { day: "جمعہ", hours: "بند" },
  { day: "ہفتہ", hours: "بند" },
];

export const CLINIC_HOURS_EN =
  `Liaquatabad: Sun · Wed — ${CLINIC_HOURS_LIAQUATABAD_EN} | Surjani: Mon · Thu — ${CLINIC_HOURS_SURJANI_EN}`;
export const CLINIC_HOURS_UR =
  `لیاقت آباد: اتوار · بدھ — ${CLINIC_HOURS_LIAQUATABAD_UR} | سرجانی: پیر · جمعرات — ${CLINIC_HOURS_SURJANI_UR}`;

/** Shorter line for topbar */
export const CLINIC_HOURS_TOPBAR_EN =
  "Liaquatabad: Sun & Wed 6–9 PM | Surjani: Mon & Thu 7–9 PM";
export const CLINIC_HOURS_TOPBAR_UR =
  "لیاقت آباد: اتوار و بدھ 6–9 بجے | سرجانی: پیر و جمعرات 7–9 بجے";

export const CLINIC_HOURS_SHORT_EN = "Surjani Mon & Thu; Liaquatabad Sun & Wed";
export const CLINIC_HOURS_SHORT_UR = "سرجانی پیر و جمعرات؛ لیاقت آباد اتوار و بدھ";

export const CLINIC_CITY = "Karachi";
export const CLINIC_AREA = "Surjani Town";

export const CLINIC_PHONE_E164 = "+923141000717";
export const CLINIC_PHONE_DISPLAY = "0314-1000717";
export const CLINIC_WHATSAPP = "923141000717";
/** Email removed from public site — WhatsApp-only contact. Kept empty for legacy imports. */
export const CLINIC_EMAIL = "";

export const CLINIC_MAP_QUERY = "Rohani Homeo Clinic Surjani Town Karachi";

/** Branch 1 — Surjani Town */
export const CLINIC_MAP_URL =
  "https://www.google.com/maps/place/Rohani+Homeo+Clinic/@24.9753047,67.0659066,17z/data=!3m1!4b1!4m6!3m5!1s0x3eb340e918371b65:0xe7f9746b0e36fd7b!8m2!3d24.9753047!4d67.0659066!16s%2Fg%2F11zq3ypxv";

export const CLINIC_MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3616.7298400967734!2d67.06590659999999!3d24.975304699999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb340e918371b65%3A0xe7f9746b0e36fd7b!2sRohani%20Homeo%20Clinic!5e0!3m2!1sen!2s!4v1795467923330!5m2!1sen!2s";

export const CLINIC_MAP_LAT = 24.9753047;
export const CLINIC_MAP_LNG = 67.0659066;

/** Branch 2 — Liaquatabad Town */
export const CLINIC_BRANCH_LIAQUATABAD_MAP_URL =
  "https://www.google.com/maps/place/24%C2%B054'24.0%22N+67%C2%B002'34.6%22E/@24.9066585,67.0403558,17z/data=!3m1!4b1!4m4!3m3!8m2!3d24.9066585!4d67.0429307?hl=en";

export const CLINIC_BRANCH_LIAQUATABAD_MAP_EMBED_SRC =
  "https://www.google.com/maps?q=24.9066585,67.0429307&z=17&output=embed";

export const CLINIC_BRANCH_LIAQUATABAD_LAT = 24.9066585;
export const CLINIC_BRANCH_LIAQUATABAD_LNG = 67.0429307;

export const CLINIC_BRANCHES = [
  {
    id: "surjani",
    nameEn: "Surjani Town Branch",
    nameUr: "سرجانی ٹاؤن برانچ",
    daysEn: "Monday · Thursday",
    daysUr: "پیر · جمعرات",
    hoursEn: CLINIC_HOURS_SURJANI_EN,
    hoursUr: CLINIC_HOURS_SURJANI_UR,
    addressEn: CLINIC_ADDRESS_EN,
    addressUr: CLINIC_ADDRESS_UR,
    mapUrl: CLINIC_MAP_URL,
    mapEmbed: CLINIC_MAP_EMBED_SRC,
  },
  {
    id: "liaquatabad",
    nameEn: "Liaquatabad Branch",
    nameUr: "لیاقت آباد برانچ",
    daysEn: "Sunday · Wednesday",
    daysUr: "اتوار · بدھ",
    hoursEn: CLINIC_HOURS_LIAQUATABAD_EN,
    hoursUr: CLINIC_HOURS_LIAQUATABAD_UR,
    addressEn: CLINIC_BRANCH_LIAQUATABAD_ADDRESS_EN,
    addressUr: CLINIC_BRANCH_LIAQUATABAD_ADDRESS_UR,
    mapUrl: CLINIC_BRANCH_LIAQUATABAD_MAP_URL,
    mapEmbed: CLINIC_BRANCH_LIAQUATABAD_MAP_EMBED_SRC,
  },
];

export const CLINIC_SOCIAL_FACEBOOK = "https://www.facebook.com/share/1CKiMegiXf/";
export const CLINIC_SOCIAL_YOUTUBE = "https://www.youtube.com/@nooriroohaniclinic";
export const CLINIC_SOCIAL_INSTAGRAM = "https://www.instagram.com/nooriroohanihomeoclinic/";
