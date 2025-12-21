// الملف ده بيمثل الـ Backend بتاعنا كـ Serverless Function على Vercel.
// هو اللي هيتعامل مع Gemini AI بأمان، وهيخفي الـ API Key عن المتصفح.
// لما الفرونت إند يطلب حاجة من /api/gemini، الكود ده هو اللي هيشتغل.

export default async function handler(req, res) {
  // بنقرأ الـ API Key من الـ Environment Variables، وده بيكون متخزن بأمان في Vercel ومش بيظهر لأي حد.
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  if (!GEMINI_API_KEY) {
    return res.status(500).json({ error: 'Gemini API key is not configured on the server.' });
  }

  try {
    const { action, payload } = req.body;
    
    // بنحدد أي دالة هنستخدم بناءً على الـ "action" اللي جاية من الفرونت إند
    switch (action) {
      case 'vision':
        return await handleVision(payload, GEMINI_API_KEY, res);
      case 'chat':
        return await handleChat(payload, GEMINI_API_KEY, res);
      case 'analysis':
        return await handleAnalysis(payload, GEMINI_API_KEY, res);
      default:
        return res.status(400).json({ error: 'Invalid action specified.' });
    }
  } catch (error) {
    console.error('Error in Gemini API handler:', error);
    return res.status(500).json({ error: 'An internal server error occurred.' });
  }
}

// دالة لمعالجة طلبات تحليل الصور (Vision)
async function handleVision(payload, apiKey, res) {
  const { base64Image, invoiceType } = payload;
  if (!base64Image || !invoiceType) {
    return res.status(400).json({ error: 'Missing image or invoice type for vision analysis.' });
  }

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [
          { text: `Analyze this image as a "${invoiceType}". Extract the total amount (with currency), the date (YYYY-MM-DD), and a very short description (max 5 words in Arabic). Return ONLY a raw JSON object (no markdown) with keys: "amount", "date", "description". If unclear, return "amount": "غير واضح", "date": "غير محدد".` },
          { inlineData: { mimeType: "image/jpeg", data: base64Image } }
        ]
      }]
    })
  });
  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  const cleanText = text.replace(/```json|```/g, '').trim();
  return res.status(200).json(JSON.parse(cleanText));
}

// دالة لمعالجة طلبات الشات
async function handleChat(payload, apiKey, res) {
  const { prompt } = payload;
  if (!prompt) {
    return res.status(400).json({ error: 'Missing prompt for chat.' });
  }

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: `أنت مساعد مالي ذكي باللغة العربية. جاوب باختصار واحترافية. السؤال: ${prompt}` }] }]
    })
  });
  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "عذراً، لم أستطع فهم ذلك.";
  return res.status(200).json({ text });
}

// دالة لمعالجة طلبات تحليل البيانات
async function handleAnalysis(payload, apiKey, res) {
  const { invoicesList } = payload;
  if (!invoicesList) {
    return res.status(400).json({ error: 'Missing invoices list for analysis.' });
  }

  const prompt = `
    قم بتحليل قائمة الفواتير التالية وقدم ملخصاً مالياً باللغة العربية (إجمالي المبيعات، إجمالي المشتريات، صافي الربح، ونصيحة قصيرة).
    البيانات: ${JSON.stringify(invoicesList)}
  `;
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
  });
  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "لا يمكن تحليل البيانات حالياً.";
  return res.status(200).json({ text });
}
