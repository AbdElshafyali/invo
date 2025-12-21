// الملف ده بقى مجرد وسيط آمن بيكلم الـ Backend (الـ Serverless Function)
// اللي عملناها في /api/gemini.js
// دلوقتي الـ API Key في أمان تام في الباك إند، والفرونت إند مبقاش يعرف عنه أي حاجة.

// دالة عامة بتكلم الباك إند بتاعنا
async function callOurBackend(action, payload) {
  try {
    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, payload }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      // بنرجع شكل الخطأ عشان الـ UI يقدر يتعامل معاه
      console.error(`API Error (${action}):`, errorData.error);
      if (action === 'vision') {
        return { amount: "---", date: new Date().toISOString().split('T')[0], description: "فشل التحليل" };
      }
      return `حدث خطأ في الخادم: ${errorData.error}`;
    }

    return await response.json();
  } catch (error) {
    console.error(`Network or parsing error (${action}):`, error);
    if (action === 'vision') {
      return { amount: "---", date: new Date().toISOString().split('T')[0], description: "فشل الاتصال" };
    }
    return "حدث خطأ في الاتصال بالخادم.";
  }
}

export const callGeminiVision = async (base64Image, invoiceType) => {
  // بنكلم الباك إند بتاعنا وبنبعتله الصورة عشان هو يحللها بأمان
  return callOurBackend('vision', { base64Image, invoiceType });
};

export const callGeminiChat = async (prompt) => {
  // بنكلم الباك إند بتاعنا وبنبعتله السؤال عشان هو يرد عليه بأمان
  const response = await callOurBackend('chat', { prompt });
  // الباك إند بيرجع أوبجكت فيه خاصية اسمها text
  return response.text || "عذراً، لم أستطع فهم ذلك.";
};

export const callGeminiAnalysis = async (invoicesList) => {
  // بنكلم الباك إند بتاعنا وبنبعتله لستة الفواتير عشان هو يحللها بأمان
  const response = await callOurBackend('analysis', { invoicesList });
  // الباك إند بيرجع أوبجكت فيه خاصية اسمها text
  return response.text || "لا يمكن تحليل البيانات حالياً.";
};