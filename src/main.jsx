// ده الملف الرئيسي اللي بيشغل تطبيق React بتاعنا.
// وظيفته إنه بيعمل ربط بين تطبيق React وصفحة الـ HTML (ملف index.html).
// هو اللي بيحدد فين الـ "root" (الجذر) بتاع التطبيق في صفحة الـ HTML وبيعرض فيه المكون الأساسي `App`.

import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // ملف الـ CSS الأساسي بتاع التطبيق
import App from './App.jsx' // المكون الأساسي بتاعنا
import './i18n'; // إعدادات تدويل التطبيق (Internationalization)

// هنا بنحدد العنصر اللي ID بتاعه 'root' في ملف index.html
// وبنطلب من React إنه يبدأ يعرض التطبيق بتاعنا فيه.
createRoot(document.getElementById('root')).render(
  // <Suspense>: دي ميزة في React بتسمح لنا نعرض "fallbacks" (حاجة مؤقتة)
  // زي كلمة "loading" مثلاً، لحد ما المكونات اللي بتحمل بيانات (زي البيانات اللي بتيجي من الـ API) تكون جاهزة.
  <Suspense fallback="جار التحميل...">
    {/* <StrictMode>: دي أداة بتساعدنا نكتشف المشاكل المحتملة في الكود بتاعنا أثناء التطوير.
    بتعمل تحققات إضافية ومش بتأثر على أداء التطبيق في مرحلة الإنتاج (production). */}
    <StrictMode>
      <App /> {/* ده المكون الرئيسي اللي بنعرضه */}
    </StrictMode>
  </Suspense>,
)
