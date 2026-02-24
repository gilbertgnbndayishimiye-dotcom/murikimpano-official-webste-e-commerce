import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      welcome: "Welcome to Murikimpano Innovation Hub",
      search_placeholder: "Search for products, services...",
      categories: "Categories",
      sign_in: "Sign In",
      register: "Register",
      cart: "Cart",
      orders: "Orders",
      language: "Language",
      currency: "Currency",
      footer_about: "Innovation, technology, digital solutions, modern online services.",
      contact_us: "Contact Us",
      location: "Burundi – Kirundo – Busoni",
      whatsapp: "WhatsApp",
      phone: "Phone",
      email: "Email"
    }
  },
  rn: {
    translation: {
      welcome: "Kaze kuri Murikimpano Innovation Hub",
      search_placeholder: "Rondera ibikoresho, serivisi...",
      categories: "Imice",
      sign_in: "Injira",
      register: "Iyandikishe",
      cart: "Ikarini",
      orders: "Ivyo watumye",
      language: "Ururimi",
      currency: "Ifaranga",
      footer_about: "Ihinguriro ry'ubuhinga, ikoranabuhanga, n'ibindi.",
      contact_us: "Twandikire",
      location: "Burundi – Kirundo – Busoni",
      whatsapp: "WhatsApp",
      phone: "Terefone",
      email: "Imeeli"
    }
  },
  fr: {
    translation: {
      welcome: "Bienvenue sur Murikimpano Innovation Hub",
      search_placeholder: "Rechercher des produits, services...",
      categories: "Catégories",
      sign_in: "Se connecter",
      register: "S'inscrire",
      cart: "Panier",
      orders: "Commandes",
      language: "Langue",
      currency: "Devise",
      footer_about: "Innovation, technologie, solutions numériques, services en ligne modernes.",
      contact_us: "Contactez-nous",
      location: "Burundi – Kirundo – Busoni",
      whatsapp: "WhatsApp",
      phone: "Téléphone",
      email: "E-mail"
    }
  },
  rw: {
    translation: {
      welcome: "Ikaze kuri Murikimpano Innovation Hub",
      search_placeholder: "Shaka ibicuruzwa, serivisi...",
      categories: "Ibyiciro",
      sign_in: "Injira",
      register: "Iyandikishe",
      cart: "Ikarita",
      orders: "Ibyo watumye",
      language: "Ururimi",
      currency: "Ifaranga",
      footer_about: "Guhanga udushya, ikoranabuhanga, n'ibindi.",
      contact_us: "Twandikire",
      location: "Burundi – Kirundo – Busoni",
      whatsapp: "WhatsApp",
      phone: "Terefone",
      email: "Imeeli"
    }
  },
  zh: {
    translation: {
      welcome: "欢迎来到 Murikimpano 创新中心",
      search_placeholder: "搜索产品、服务...",
      categories: "类别",
      sign_in: "登录",
      register: "注册",
      cart: "购物车",
      orders: "订单",
      language: "语言",
      currency: "货币",
      footer_about: "创新、技术、数字解决方案、现代在线服务。",
      contact_us: "联系我们",
      location: "布隆迪 – 基龙多 – 布索尼",
      whatsapp: "WhatsApp",
      phone: "电话",
      email: "电子邮件"
    }
  },
  sw: {
    translation: {
      welcome: "Karibu Murikimpano Innovation Hub",
      search_placeholder: "Tafuta bidhaa, huduma...",
      categories: "Jamii",
      sign_in: "Ingia",
      register: "Jisajili",
      cart: "Kikapu",
      orders: "Agizo",
      language: "Lugha",
      currency: "Sarafu",
      footer_about: "Ubunifu, teknolojia, suluhisho za kidijitali, huduma za kisasa za mtandaoni.",
      contact_us: "Wasiliana Nasi",
      location: "Burundi – Kirundo – Busoni",
      whatsapp: "WhatsApp",
      phone: "Simu",
      email: "Barua pepe"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
