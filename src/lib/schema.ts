import { site, teachers, courses } from "@/lib/site";

const SITE_URL = import.meta.env.SITE ?? "https://rhinepiano.com";

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "MusicSchool"],
  "@id": `${SITE_URL}/#organization`,
  name: site.nameZh,
  alternateName: site.nameEn,
  description:
    "桃園市平鎮區的古典鋼琴教學工作室。陪伴孩子，在琴聲裡長大。古典鋼琴個別課、小提琴、音樂鑑賞、音樂與手作。",
  url: SITE_URL,
  telephone: site.phone.replace(/\s/g, ""),
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "廣達里廣成街3號二樓",
    addressLocality: "平鎮區",
    addressRegion: "桃園市",
    postalCode: "324",
    addressCountry: "TW",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "13:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "15:00",
      closes: "20:00",
    },
  ],
  areaServed: [
    { "@type": "AdministrativeArea", name: "平鎮區" },
    { "@type": "AdministrativeArea", name: "中壢區" },
    { "@type": "AdministrativeArea", name: "過嶺" },
    { "@type": "AdministrativeArea", name: "青埔" },
    { "@type": "AdministrativeArea", name: "楊梅區" },
  ],
  foundingDate: "2014",
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/images/newLogo.webp`,
  },
  sameAs: [
    "https://www.facebook.com/profile.php?id=100063594650240",
  ],
  founder: {
    "@type": "Person",
    name: teachers[0].nameEn,
    jobTitle: teachers[0].title,
  },
} as const;

export const coursesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "萊茵古典鋼琴工作室課程",
  url: `${SITE_URL}/courses`,
  itemListElement: courses.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Course",
      name: c.titleZh,
      alternateName: c.titleEn,
      description: c.body,
      provider: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: site.nameZh,
      },
    },
  })),
} as const;

export const teachersSchema = teachers.map((t) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: t.nameEn,
  alternateName: t.nameZh,
  jobTitle: t.title,
  description: t.bio,
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "degree",
    recognizedBy: {
      "@type": "Organization",
      name: t.degree.split("·")[0].trim(),
    },
  },
  worksFor: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: site.nameZh,
  },
  ...(t.photo ? { image: `${SITE_URL}${t.photo}` } : {}),
}));

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "幾歲可以開始學鋼琴？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "建議 6 歲以上開始學習古典鋼琴個別課。幼兒音樂相關課程（音樂與手作）適合 5–10 歲的孩子。",
      },
    },
    {
      "@type": "Question",
      name: "上課地點在哪裡？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "位於桃園市平鎮區廣達里廣成街 3 號二樓，鄰近中壢、楊梅、青埔、過嶺等地區，車程約 15 分鐘內。",
      },
    },
    {
      "@type": "Question",
      name: "上課方式是什麼？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "古典鋼琴與小提琴採個別課制，每堂 50 分鐘。音樂鑑賞為小班制，音樂與手作為主題式工作坊，每期 4 堂。全面採預約制。",
      },
    },
  ],
} as const;

export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
