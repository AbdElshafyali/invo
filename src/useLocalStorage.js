// الملف ده بيقدم "React Hook" مخصص اسمه `useLocalStorage`.
// وظيفته إنه يسهّل علينا نخزن ونجيب البيانات من الـ `localStorage` بتاع المتصفح.
// **نقطة مهمة جداً (بالبلدي):**
// البيانات اللي بتتخزن في `localStorage` دي بتكون **خاصة بالمتصفح بتاع اليوزر ده بس**.
// يعني لو اليوزر فتح التطبيق من جهاز تاني أو متصفح تاني، مش هيلاقي نفس البيانات دي.
// و**مفيش أي ربط ليها بالباك إند (PostgreSQL) بشكل مباشر**.
// عشان كده، أي بيانات حساسة أو مهمة (زي بيانات اليوزرز، الفواتير، المنتجات، الموظفين، إلخ)
// في تطبيق SaaS بتاعنا اللي فيه تعدد شركات (multi-tenancy)، لازم **دايماً تتخزن وتتجاب من الباك إند بتاعنا (PostgreSQL)**.
// الـ `localStorage` نستخدمه بس في حاجات خفيفة ومش حساسة، زي تفضيلات الـ UI (الثيم، اللغة) أو البيانات المؤقتة.
import { useState, useEffect } from 'react';

function getStorageValue(key, defaultValue) {
  // الدالة دي وظيفتها إنها بتحاول تجيب قيمة من الـ `localStorage` بناءً على الـ `key` اللي بنديهولها.
  // لو لقيت قيمة، بتحولها من نص لـ JSON (لأن الـ localStorage بيخزن نصوص بس).
  // لو ملقيتش قيمة، أو حصل أي مشكلة (زي لو البيانات كانت باظت)، بترجع الـ `defaultValue` اللي احنا بنحدده.
  try {
    const saved = localStorage.getItem(key);
    const initial = saved ? JSON.parse(saved) : defaultValue;
    return initial;
  } catch (error) {
    console.error(`فيه مشكلة في قراءة الـ localStorage للـ key "${key}":`, error);
    return defaultValue;
  }
}

export const useLocalStorage = (key, defaultValue) => {
  const [value, setValue] = useState(() => {
    return getStorageValue(key, defaultValue);
  });

  useEffect(() => {
    // الجزء ده وظيفته إنه بيخزن القيمة الحالية (value) في الـ localStorage.
    // بيشتغل كل ما الـ `value` (أو الـ `key`) يتغير، عشان يضمن إن آخر حالة دايماً متسجلة.
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
};