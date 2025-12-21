// الملف ده مسؤول عن إعدادات الـ i18n (Internationalization) في التطبيق،
// وده اللي بيخلينا نقدر نغير لغة التطبيق بسهولة.
// هو بيستخدم مكتبة `i18next` عشان يتعامل مع ملفات الترجمة (translation files).
// مفيش هنا أي تفاعل مباشر مع الباك إند (PostgreSQL) أو Gemini AI، ده كله شغل فرونت إند عشان نظبط اللغات.
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpApi from 'i18next-http-backend';

i18n
  .use(HttpApi)
  // .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    lng: 'en',
    supportedLngs: ['en', 'ar'],
    fallbackLng: 'en',
    debug: process.env.NODE_ENV === 'development',
    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    },
    backend: {
      loadPath: 'locales/{{lng}}/translation.json', // هنا بنحدد مكان ملفات الترجمة. الـ `{{lng}}` دي بتستبدل باسم اللغة الحالية (مثلاً ar أو en).
    },
  });

export default i18n;