// Central place for personal info, links, projects, CV path and all translations.
// Replace values marked PLACEHOLDER with your real details.

export type Lang = "en" | "ar";

export const profile = {
  name: { en: "Faris Abdusalam", ar: "فارس عبدالسلام" },
  email: "", // PLACEHOLDER e.g. "faris@example.com"
  linkedin: "", // PLACEHOLDER e.g. "https://www.linkedin.com/in/your-handle"
  github: "", // PLACEHOLDER e.g. "https://github.com/your-handle"
  // Put your PDF at public/cv/faris-abdusalam-cv.pdf, then set this to "/cv/faris-abdusalam-cv.pdf"
  cvPath: "" as string,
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

const ph = (n: number): Project => ({
  placeholder: true,
  title: { en: `Project ${n} — placeholder`, ar: `المشروع ${n} — نص مؤقت` },
  description: {
    en: "Replace with a short description of what this project is and what you built.",
    ar: "استبدل هذا بوصف قصير للمشروع وما قمت ببنائه.",
  },
  features: {
    en: ["Key feature placeholder", "Key feature placeholder"],
    ar: ["ميزة رئيسية مؤقتة", "ميزة رئيسية مؤقتة"],
  },
  tech: ["HTML5", "CSS3", "JavaScript"],
});

export const projects: Project[] = [ph(1), ph(2), ph(3)];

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
