// الملف ده بيوفر "Context" لإدارة إعدادات التطبيق العامة،
// زي اللغة والبلد اللي بناءً عليها بنحدد العملة وشكل الأرقام.
// بيستخدم الـ `useLocalStorage` عشان يحفظ الإعدادات دي محليًا في المتصفح.
// في تطبيق حقيقي، الإعدادات دي كلها المفروض تتخزن في الباك إند (PostgreSQL)
// عشان تفضل ثابتة لليوزر على أي جهاز يدخل منه، وتكون مرتبطة بحسابه.
import React, { createContext, useContext } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { useTranslation } from 'react-i18next';

const SettingsContext = createContext();

export const useSettings = () => useContext(SettingsContext);

export const SettingsProvider = ({ children }) => {
  // اللغة: بنجيبها من الـ localStorage، والقيمة الافتراضية "ar" (عربي).
  // المفروض تتخزن في الباك إند لثبات الإعدادات.
  const [language, setLanguage] = useLocalStorage('language', 'ar');

  // البلد: بنجيبها من الـ localStorage، والقيمة الافتراضية "EG" (مصر).
  // برضه المفروض تتخزن في الباك إند.
  const [country, setCountry] = useLocalStorage('country', 'EG');
  const { i18n } = useTranslation();

  const formatCurrency = (value) => {
    // الدالة دي بتنسق الرقم عشان يظهر كعملة (مثلاً 1,234.50 ج.م).
    // بتعتمد على اللغة والبلد اللي اليوزر مختارهم عشان تحدد شكل العملة والرمز بتاعها.
    // في أنظمة أكبر، ممكن أكواد العملات دي نفسها تتجاب من الباك إند عشان تكون ديناميكية أكتر.
    if (typeof value !== 'number') {
      return value;
    }

    const currentLang = i18n.language; // 'ar' or 'en'
    const selectedCountry = country; // 'EG' or 'SA' (from state)

    let currencyCode = 'USD'; // Default fallback
    let locale = currentLang; // Default locale

    if (selectedCountry === 'EG') {
      currencyCode = 'EGP';
      locale = currentLang === 'ar' ? 'ar-EG' : 'en-EG';
    } else if (selectedCountry === 'SA') {
      currencyCode = 'SAR';
      locale = currentLang === 'ar' ? 'ar-SA' : 'en-SA';
    } else {
      // You might want to handle other countries or a default
      // For now, let's assume EGP for other cases as a default if country is not EG/SA
      currencyCode = 'EGP';
      locale = currentLang === 'ar' ? 'ar-EG' : 'en-EG';
    }


    try {
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currencyCode,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);
    } catch (error) {
      console.error("Currency formatting error:", error);
      // Fallback for invalid currency codes
      return `${value.toFixed(2)} ${currencyCode}`;
    }
  };

  const value = {
    language,
    setLanguage,
    country,
    setCountry,
    formatCurrency,
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};
