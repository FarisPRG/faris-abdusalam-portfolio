// Central place for personal info, links, projects, CV path and all translations.
// Replace values marked PLACEHOLDER with your real details.

export type Lang = "en" | "ar";

export const profile = {
  name: { en: "Faris Abdusalam", ar: "فارس عبدالسلام" },
  email: "faris.a.mohamed3@gmail.com",
  linkedin: "https://www.linkedin.com/in/faris-abdusalam",
  github: "https://github.com",
  // Put your PDF at public/cv/faris-abdusalam-cv.pdf, then set this to "/cv/faris-abdusalam-cv.pdf"
  cvPath: "/cv/faris-abdusalam-cv.pdf" as string,
  cvDownloadName: "Faris-Abdusalam-Front-End-Developer-CV.pdf",
};

export type Project = {
  placeholder: boolean;
  image?: string; // e.g. imported image or "/images/project-1.webp"
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  features: Record<Lang, string[]>;
  tech: string[];
  liveUrl?: string;
  codeUrl?: string;
};

export const projects: Project[] = [
  {
    placeholder: false,
    image: "/images/enaya-care.webp",
    title: { en: "Enaya Care", ar: "عناية" },
    description: {
      en: "Brand website for a Saudi beauty and wellness company established in 2006, presenting three salon brands — Women, Men and Kids — across 20+ branches nationwide.",
      ar: "موقع تعريفي لشركة سعودية للعناية والتجميل تأسست عام ٢٠٠٦، يقدّم ثلاث علامات — النساء والرجال والأطفال — في أكثر من ٢٠ فرعًا حول المملكة.",
    },
    features: {
      en: [
        "Editorial hero with a three-brand carousel",
        "Branch presence across Riyadh, Jeddah, Makkah and Taif",
        "Awards section and Zenoti online booking link",
      ],
      ar: [
        "واجهة رئيسية أنيقة مع شريط تنقّل للعلامات الثلاث",
        "استعراض الفروع في الرياض وجدة ومكة والطائف",
        "قسم الجوائز مع رابط الحجز عبر Zenoti",
      ],
    },
    tech: ["React", "Vite", "Tailwind CSS", "Server-Side Rendering"],
    liveUrl: "https://enaya-care.vercel.app/",
  },
  {
    placeholder: false,
    image: "/images/regent-legacy.webp",
    title: { en: "Regent Sama Al-Najah", ar: "ريجينت سما النجاح" },
    description: {
      en: "Website for an executive training institute in Riyadh delivering accredited programs and corporate advisory, in Arabic and English.",
      ar: "موقع لمعهد تدريب تنفيذي في الرياض يقدّم برامج معتمدة واستشارات للشركات، بالعربية والإنجليزية.",
    },
    features: {
      en: [
        "Bilingual English / Arabic layout with a language toggle",
        "Program catalogue with durations and enrollment details",
        "Institute stats: professionals trained and corporate partners",
      ],
      ar: [
        "تصميم ثنائي اللغة عربي / إنجليزي مع زر تبديل اللغة",
        "كتالوج البرامج مع المدد والتفاصيل",
        "أرقام المعهد: المتدربون والشركاء من الشركات",
      ],
    },
    tech: ["React", "Vite", "Tailwind CSS", "RTL Support"],
    liveUrl: "https://regent-legacy.vercel.app/",
  },
];

export const t = {
  en: {
    nav: { home: "Home", projects: "Projects", contact: "Contact" },
    toggle: "العربية",
    toggleAria: "Switch to Arabic",
    menu: "Open menu",
    close: "Close menu",
    eyebrow: "Portfolio — 2026",
    title: "Front-End Developer",
    headline: "Crafting calm, considered interfaces for the modern web.",
    intro:
      "Junior Front-End Developer with 1 year of experience, skilled in Webflow, HTML5, CSS3 and JavaScript. Passionate about building modern web applications and continually refining my design and development skills.",
    viewProjects: "View My Projects",
    cv: "Download My CV",
    cvMissing: "CV coming soon",
    cvMissingNote: "CV file not added yet (public/cv/).",
    projectsEyebrow: "Selected work",
    projectsTitle: "Projects",
    projectsLead: "A small collection of things I have designed and built.",
    features: "Key features",
    tech: "Technologies",
    viewSite: "View Website",
    viewCode: "View Code",
    placeholder: "Placeholder",
    imagePlaceholder: "Project image placeholder",
    contactEyebrow: "Get in touch",
    contactTitle: "Let's build something thoughtful.",
    contactLead: "Open to junior roles, freelance work and collaborations. I'd be glad to hear from you.",
    email: "Email",
    linkPending: "Link to be added",
    footer: "Designed & built by Faris Abdusalam.",
    rights: "All rights reserved.",
    backTop: "Back to top",
    metaTitle: "Faris Abdusalam — Front-End Developer",
  },
  ar: {
    nav: { home: "الرئيسية", projects: "المشاريع", contact: "تواصل" },
    toggle: "English",
    toggleAria: "التبديل إلى الإنجليزية",
    menu: "فتح القائمة",
    close: "إغلاق القائمة",
    eyebrow: "معرض الأعمال — ٢٠٢٦",
    title: "مطوّر واجهات أمامية",
    headline: "أصمّم واجهات هادئة ومدروسة للويب الحديث.",
    intro:
      "مطوّر واجهات أمامية مبتدئ بخبرة سنة واحدة، أُتقن Webflow و HTML5 و CSS3 و JavaScript. شغوف ببناء تطبيقات ويب حديثة وتطوير مهاراتي في التصميم والبرمجة باستمرار.",
    viewProjects: "استعرض مشاريعي",
    cv: "تحميل السيرة الذاتية",
    cvMissing: "السيرة الذاتية قريبًا",
    cvMissingNote: "لم يُضف ملف السيرة الذاتية بعد.",
    projectsEyebrow: "أعمال مختارة",
    projectsTitle: "المشاريع",
    projectsLead: "مجموعة صغيرة من الأعمال التي صممتها وبنيتها.",
    features: "أبرز المزايا",
    tech: "التقنيات",
    viewSite: "زيارة الموقع",
    viewCode: "عرض الكود",
    placeholder: "مؤقت",
    imagePlaceholder: "صورة مؤقتة للمشروع",
    contactEyebrow: "تواصل معي",
    contactTitle: "لنصنع معًا شيئًا مدروسًا.",
    contactLead: "متاح للوظائف المبتدئة والعمل الحر والتعاون. يسعدني تواصلك.",
    email: "البريد الإلكتروني",
    linkPending: "سيُضاف الرابط قريبًا",
    footer: "تصميم وتطوير فارس عبدالسلام.",
    rights: "جميع الحقوق محفوظة.",
    backTop: "العودة للأعلى",
    metaTitle: "فارس عبدالسلام — مطوّر واجهات أمامية",
  },
} as const;
