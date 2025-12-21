// ده ملف الـ Context بتاع الثيم (ThemeContext).
// المكون ده مسؤول عن إدارة الثيم بتاع التطبيق (الوضع الفاتح أو الداكن).
// هو بيستخدم الـ `useLocalStorage` عشان يحفظ اختيار اليوزر للثيم على جهازه.
// في تطبيق حقيقي، ممكن نخزن تفضيل الثيم ده في الباك إند (PostgreSQL)
// ضمن بيانات اليوزر، عشان لو اليوزر فتح التطبيق من جهاز تاني، يلاقي نفس الثيم اللي كان مختاره.
import React, { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from '../useLocalStorage';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // الـ `theme` ده بيجيب القيمة من الـ localStorage (لو موجودة)، لو مفيش، بيخليها 'light' كقيمة افتراضية.
  // زي ما قلنا قبل كده، دي ممكن تتخزن في الباك إند عشان تفضل ثابتة لليوزر.
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
