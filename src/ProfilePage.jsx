import React, { useState } from 'react';
import { Loader2, MailCheck, PhoneCall, ShieldCheck, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ProfilePage = ({ currentUser, setCurrentUser }) => {
  const { t } = useTranslation();
  // صفحة الملف الشخصي دي بتستقبل بيانات اليوزر الحالي (currentUser) كـ prop.
  // في التطبيق الحقيقي، البيانات دي كلها المفروض بتتجاب من الباك إند (PostgreSQL)
  // عن طريق API call، بناءً على الـ "توكن" اللي اليوزر استلمه بعد تسجيل الدخول.
  // وده بيضمن إن كل يوزر يشوف بياناته بس، وإن البيانات دي مربوطة بالـ tenant_id بتاعه.
  const [isEmailVerifying, setIsEmailVerifying] = useState(false);
  const [isPhoneVerifying, setIsPhoneVerifying] = useState(false);

  const handleVerifyEmail = () => {
    setIsEmailVerifying(true);
    // **ربط الـ Backend:**
    // هنا المفروض بنعمل API call للباك إند (مثلاً: POST /api/user/verify-email).
    // الباك إند بيقوم بإرسال كود تحقق على الإيميل بتاع اليوزر.
    // بعد ما اليوزر يدخل الكود ده، بنعمل API call تانية للباك إند عشان يتحقق من الكود
    // ويحدث الـ `isEmailVerified` في قاعدة بيانات الـ PostgreSQL.
    setTimeout(() => {
      setCurrentUser(prev => ({ ...prev, isEmailVerified: true })); // ده مجرد تحديث للـ UI، مش للـ DB الحقيقية.
      setIsEmailVerifying(false);
    }, 2000);
  };

  const handleVerifyPhone = () => {
    setIsPhoneVerifying(true);
    // **ربط الـ Backend:**
    // نفس الفكرة هنا، بنعمل API call للباك إند (مثلاً: POST /api/user/verify-phone).
    // الباك إند بيرسل كود تحقق لرقم تليفون اليوزر.
    // وبعد ما اليوزر يدخل الكود، بنبعت للباك إند عشان يتأكد ويحدث الـ `isPhoneVerified` في الـ PostgreSQL.
    setTimeout(() => {
      setCurrentUser(prev => ({ ...prev, isPhoneVerified: true })); // ده مجرد تحديث للـ UI.
      setIsPhoneVerifying(false);
    }, 2000);
  };

  const InfoCard = ({ title, children }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-3">{title}</h3>
      <div className="space-y-4">{children}</div>
    </div>
  );

  const InfoRow = ({ label, value, verified, onVerify, isVerifying }) => (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="font-semibold text-gray-700">{value}</p>
      </div>
      {verified ? (
        <span className="flex items-center gap-1.5 text-xs font-bold bg-green-100 text-green-700 px-3 py-1 rounded-full"><ShieldCheck size={14} /> {t('confirmed')}</span>
      ) : (
        <button onClick={onVerify} disabled={isVerifying} className="flex items-center gap-1.5 text-xs font-bold bg-blue-100 text-blue-700 px-3 py-1 rounded-full hover:bg-blue-200 disabled:opacity-50">
          {isVerifying ? <Loader2 size={14} className="animate-spin" /> : (label === t('email_address') ? <MailCheck size={14} /> : <PhoneCall size={14} />)}
          {isVerifying ? t('verifying') : t('confirm_button')}
        </button>
      )}
    </div>
  );

  return (
    <div className="flex-1 bg-gray-50 p-4 md:p-8 overflow-y-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">{t('profile_page_title')}</h1>
        <p className="text-gray-500 mt-1">{t('profile_page_subtitle')}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <InfoCard title={t('basic_information_title')}>
            <div className="flex items-center gap-4">
              <img src={currentUser.profilePic} alt="Profile" className="w-20 h-20 rounded-full object-cover shadow-md" />
              <div>
                <p className="text-xl font-bold text-gray-800">{currentUser.name}</p>
                <p className="text-gray-500">@{currentUser.nickname}</p>
              </div>
            </div>
          </InfoCard>

          <InfoCard title={t('contact_methods_title')}>
            <InfoRow label={t('email_address')} value={currentUser.email} verified={currentUser.isEmailVerified} onVerify={handleVerifyEmail} isVerifying={isEmailVerifying} />
            <InfoRow label={t('phone_number_label')} value={currentUser.phone} verified={currentUser.isPhoneVerified} onVerify={handleVerifyPhone} isVerifying={isPhoneVerifying} />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{t('country')}</p>
                <p className="font-semibold text-gray-700">{currentUser.country}</p>
              </div>
            </div>
          </InfoCard>
        </div>

        <div className="lg:col-span-1">
          <InfoCard title={t('security_and_protection_title')}>
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                {t('security_tips_message')}
              </p>
              <button className="w-full text-left flex items-center gap-3 p-3 rounded-xl hover:bg-slate-100">
                <ShieldCheck size={20} className="shrink-0 text-blue-600" />
                <span className="font-medium">{t('enable_two_factor_auth')}</span>
              </button>
              <button className="w-full text-left flex items-center gap-3 p-3 rounded-xl hover:bg-slate-100">
                <Clock size={20} className="shrink-0 text-blue-600" />
                <span className="font-medium">{t('view_activity_log')}</span>
              </button>
            </div>
          </InfoCard>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;