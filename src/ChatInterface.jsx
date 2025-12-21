import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Bot, Sparkles, Loader2, PieChart, Send, Image as ImageIcon } from 'lucide-react';

// مهم جداً: استدعاءات Gemini AI (أو أي نموذج ذكاء اصطناعي تاني) المفروض مبتحصلش هنا في الفرونت إند مباشرة.
// لازم تحصل في الباك إند (backend) بتاعك. ليه؟
// 1. الأمان: عشان محدش يقدر يشوف الـ API Keys بتاعت Gemini.
// 2. التحكم: الباك إند هو اللي بيقدر يتحكم في البيانات اللي بتتبعت لـ Gemini وبيفلترها بناءً على الـ tenant_id (معرف الشركة).
// 3. المعالجة: الباك إند بيقدر يعالج الردود من Gemini قبل ما ترجع للفرونت إند، وممكن يخزنها في الـ PostgreSQL.

// عشان كده، أي استدعاءات لـ Gemini هنا هنحولها إنها تكلم الباك إند الأول.
// import { callGeminiChat, callGeminiAnalysis } from './gemini.js';

const ChatInterface = ({ messages, setMessages, addInvoice, invoices, currentUser }) => {
  const { t } = useTranslation();
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    // الجزء ده مسؤول عن تنظيف الـ "blob URLs" المؤقتة للصور لما المكون بيتشال (unmounts).
    // ده بيمنع إن الـ URLs دي تتخزن في الـ localStorage وتعمل مشاكل المرة الجاية.
    // في حالة وجود باك إند، الصور دي بتترفع على خدمة تخزين سحابي زي S3 وبيتم تخزين الـ URL بتاعها بس في الـ PostgreSQL،
    // فمش بنحتاج ننضف الـ blob URLs هنا.
    return () => {
      setMessages(prevMessages => 
        prevMessages.filter(msg => {
          if (msg.type === 'image' && msg.image && msg.image.startsWith('blob:')) {
            URL.revokeObjectURL(msg.image); // بنمسح الـ blob من الذاكرة
            return false; // بنشيل الرسالة دي من الـ array
          }
          return true; // بنخلي كل الرسايل التانية زي ما هي
        })
      );
    };
  }, [setMessages]); // الـ `setMessages` ده ثابت فمش هيسبب إعادة تحميل لا نهائية.

  // الدالة دي اللي بتبعت الرسايل النصية لـ Gemini AI عن طريق الباك إند.
  const handleSend = async () => {
    if (!inputText.trim()) return;
    const userText = inputText;
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text: userText, type: 'text' }]);
    setInputText('');
    
    setIsTyping(true);
    // **ربط الـ Backend:**
    // هنا المفروض بنعمل طلب (API call) للـ backend (مثلاً: POST /api/chat/send)
    // وبنبعت فيه رسالة اليوزر (`userText`).
    // الباك إند بيستقبل الرسالة دي، وبيجهزها، وبيبعتها لـ Gemini AI.
    // مهم جداً: الباك إند هنا هو اللي هيكون مسؤول عن إنه يفلتر أي بيانات هيبعتها لـ Gemini AI
    // عشان يتأكد إنها خاصة بشركة اليوزر الحالي (عن طريق الـ `tenant_id` بتاعه)
    // عشان نضمن الخصوصية في نظام الـ SaaS.
    // بعد ما Gemini AI بيرد، الباك إند بيرجع الرد ده للفرونت إند.
    // const reply = await callYourBackendChat(userText); 
    const reply = t('text_response_unavailable');
    setIsTyping(false);
    setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: reply, type: 'text' }]);
  };

  // الدالة دي المفروض بتعمل تحليل مالي للفواتير الموجودة باستخدام Gemini AI عن طريق الباك إند.
  const handleFinancialAnalysis = async () => {
    setIsAnalyzing(true);
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text: t('financial_analysis_prompt'), type: 'text' }]);
    
    // **ربط الـ Backend:**
    // هنا المفروض بنعمل طلب (API call) للـ backend (مثلاً: POST /api/analysis/financial)
    // الباك إند بيستقبل الطلب ده، وبيجيب كل الفواتير الخاصة بالشركة دي من قاعدة بيانات الـ PostgreSQL (عن طريق الـ tenant_id).
    // بعدين الباك إند بيستخدم Gemini AI عشان يعمل التحليل المالي على الفواتير دي.
    // الرد بتاع Gemini AI (التحليل المالي) الباك إند بيرجعه هنا للفرونت إند عشان يتعرض لليوزر.
    // const analysis = await callYourBackendAnalysis(invoices);
    const analysis = t('financial_analysis_unavailable');
    setIsAnalyzing(false);
    setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: analysis, type: 'text' }]);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // --- دي بقى طريقة الربط مع الـ Backend بتاعك (سواء ASP.NET أو غيره) ---

    // 1. بنعرض الصورة اللي اليوزر رفعها فوراً في الشات عشان يحس إن فيه استجابة سريعة.
    const imageUrl = URL.createObjectURL(file);
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', image: imageUrl, type: 'image' }]);
    setIsTyping(true);
    
    // 2. بنجهز البيانات عشان نبعتها للـ Backend.
    // الـ FormData بتسمح لنا نبعت ملفات في طلب الـ POST.
    const formData = new FormData();
    formData.append('file', file); // هنا بنضيف الملف اللي اليوزر رفعه.

    try {
      // 3. بنبعت الملف ده للـ Backend بتاعك عن طريق API Call.
      // الباك إند هو اللي بيستقبل الملف ده، بيقوم بتحليله باستخدام Gemini AI لاستخراج بيانات الفاتورة.
      // بعد ما Gemini AI بيستخرج البيانات، الباك إند بيخزن البيانات دي في قاعدة بيانات PostgreSQL
      // وبيضيف عليها الـ `tenant_id` عشان نعرف الفاتورة دي تابعة لأنهي شركة.
      // بعد كده، الباك إند ممكن يرجع للفرونت إند رسالة تأكيد أو البيانات المستخرجة.
      const apiUrl = `${import.meta.env.VITE_API_URL}/Invoices/upload`; // ده الـ endpoint في الباك إند اللي بيستقبل الفواتير.
      const response = await fetch(apiUrl, {
        method: 'POST',
        body: formData,
        // الـ Headers مش بنحتاجها هنا لما بنستخدم FormData، الـ fetch بيضيفها لوحده.
      });

      if (!response.ok) {
        // لو الـ Backend رجّع خطأ (مثلاً: 400, 500)، بنرمي Exception.
        throw new Error(`Server error: ${response.statusText}`);
      }

      // بنستقبل الرد من الـ Backend (غالباً بيكون JSON).
      const result = await response.json();

      // 4. بنعرض رسالة التأكيد أو الرد من الـ Backend.
      setIsTyping(false);
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: result.message, type: 'text' }]);

    } catch (error) {
      // لو حصل أي مشكلة في الاتصال بالباك إند أو الرد، بنعرض رسالة خطأ لليوزر.
      console.error("Error uploading file:", error);
      setIsTyping(false);
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: t('image_upload_error'), type: 'text' }]);
    }

    e.target.value = null; // بنصفر الـ input بتاع الملف عشان اليوزر يقدر يرفع ملف تاني.
  };


  return (
    <div className="flex flex-col h-full bg-white">
      <header className="bg-white border-b p-4 shadow-sm flex items-center justify-between">
        <h2 className="font-bold text-gray-700 flex items-center gap-2"><Bot className="text-blue-600" /> {t('chat_assistant')}</h2>
        <button onClick={handleFinancialAnalysis} disabled={isAnalyzing} className="flex items-center gap-2 text-xs md:text-sm bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-4 py-2 rounded-full hover:shadow-lg transition-all disabled:opacity-50">
          {isAnalyzing ? <Loader2 size={16} className="animate-spin" /> : <PieChart size={16} />}
          <span className="hidden md:inline">{t('financial_analysis_button')}</span>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex w-full ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[85%] md:max-w-[70%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'} gap-3`}>
              <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-blue-600' : 'bg-gradient-to-br from-indigo-500 to-purple-600'}`}>
                {msg.sender === 'user' ? <img src={currentUser.profilePic} alt="You" className="w-full h-full rounded-full object-cover" /> : <Sparkles size={18} className="text-white" />}
              </div>
              <div className="flex flex-col gap-1">
                <div className={`p-3 md:p-4 rounded-2xl shadow-sm text-sm md:text-base ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-tl-none' : 'bg-white text-gray-800 border border-gray-100 rounded-tr-none'}`}>
                  {msg.type === 'text' && <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>}
                  {msg.type === 'image' && <img src={msg.image} alt="Uploaded" className="max-w-full rounded-lg border border-white/20 max-h-60 object-cover shadow-sm" />}
                  {/* The 'options' message type is removed as it's no longer part of the flow */}
                </div>
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start w-full">
            <div className="flex flex-row gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center shrink-0"><Loader2 size={18} className="text-indigo-600 animate-spin" /></div>
              <div className="bg-white border border-gray-100 p-3 rounded-2xl rounded-tr-none shadow-sm flex items-center"><span className="text-gray-500 text-xs animate-pulse">{t('thinking')}</span></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-3 md:p-4 bg-white border-t">
        <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-xl border border-gray-200 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
          <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
          <button onClick={() => fileInputRef.current?.click()} className="p-2 text-gray-500 hover:text-indigo-600 rounded-lg transition-colors" title={t('upload_image_title')}>
            <ImageIcon size={20} />
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t('chat_placeholder')}
            className="flex-1 bg-transparent border-none outline-none text-gray-700 px-2"
          />
          <button onClick={handleSend} disabled={!inputText.trim()} className={`p-2 rounded-lg transition-all ${inputText.trim() ? 'bg-indigo-600 text-white shadow-md' : 'bg-gray-200 text-gray-400'}`}>
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
