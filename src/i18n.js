import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      "nav": {
        "home": "Home",
        "services": "Services",
        "shop": "Shop",
        "contact": "Contact",
        "book": "Book Now"
      },
      "hero": {
        "title": "Unleash Your Inner Glow",
        "subtitle": "Premium beauty treatments, expert stylists, and skincare you can trust.",
        "cta": "Explore Services"
      },
      "sections": {
        "featured": "Featured Collections",
        "services": "Our Services",
        "contact": "Get in Touch"
      },
      "footer": {
        "rights": "All rights reserved.",
        "address": "Salmiya & Mahboula, Kuwait"
      }
    }
  },
  ar: {
    translation: {
      "nav": {
        "home": "الرئيسية",
        "services": "الخدمات",
        "shop": "المتجر",
        "contact": "اتصل بنا",
        "book": "احجز موعدك"
      },
      "hero": {
        "title": "أطلقي العنان لبريقك الداخلي",
        "subtitle": "علاجات تجميلية فاخرة، خبراء تصفيف، وعناية بالبشرة تثقين بها.",
        "cta": "اكتشفي خدماتنا"
      },
      "sections": {
        "featured": "منتجات مميزة",
        "services": "خدماتنا",
        "contact": "تواصلي معنا"
      },
      "footer": {
        "rights": "جميع الحقوق محفوظة.",
        "address": "السالمية والمهبولة، الكويت"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
