// ده الملف اللي مسؤول عن الشريط الجانبي (Sidebar) بتاع التطبيق.
// الشريط ده فيه لينكات لكل صفحات التطبيق، وكمان فيه أزرار لتبديل الثيم (فاتح/غامق) وتغيير اللغة.
// الـ `currentUser` بيستخدم هنا عشان نتحكم في أي عناصر في القايمة هتظهر لأي يوزر،
// بناءً على الـ `role` بتاعه (مثلاً: المدير يشوف حاجات الموظف مبيشوفهاش).
import React, { useState } from 'react';
import {
  MessageSquare,
  LayoutDashboard,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  LogOut,
  Users,
  Shield,
  Package,
  Sun, // For light mode icon
  Moon, // For dark mode icon
  FileText, // For invoices icon
  SlidersHorizontal,
  ClipboardCheck, // For product normalization
  BookCopy, // For normalization logs
  AlertCircle, // For invoice matching
  Globe, // New import for language toggle
  ShoppingBag, // For sales
  Truck, // For suppliers
  Receipt, // For expenses
  Calculator, // For accounting
  BarChart3, // For reports
  PiggyBank, // For savings
  ShieldCheck // For guarantees
} from 'lucide-react';
import { useTheme } from './components/ThemeContext';
import { useTranslation } from 'react-i18next';
import { useSettings } from './SettingsContext'; // New import for language context

const Sidebar = ({ activeTab, setActiveTab, currentUser, onLogout }) => {
  const [isCollapsed, setIsCollapsed] = useState(window.innerWidth < 768);
  const { theme, toggleTheme } = useTheme();
  const { t, i18n } = useTranslation();
  const { language, setLanguage } = useSettings(); // Use settings context

  const toggleLanguage = () => {
    const newLang = language === 'ar' ? 'en' : 'ar';
    setLanguage(newLang);
    i18n.changeLanguage(newLang);
    // **ربط الـ Backend:**
    // تغيير اللغة ده ممكن نبعته للباك إند (API call) عشان يتخزن كتفضيل لليوزر ده في PostgreSQL.
    // وده بيضمن إن اليوزر لما يفتح التطبيق من أي جهاز تاني، يلاقي نفس اللغة اللي كان مختارها.
  };

  return (
    <div
      className={`${isCollapsed ? 'w-20' : 'w-auto min-w-[16rem]'} bg-slate-900 text-white flex flex-col shadow-xl z-20 transition-all duration-300 relative`}
    >
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={`absolute top-9 bg-blue-600 rounded-full p-1 text-white border-2 border-slate-900 hover:bg-blue-500 transition-colors z-50 shadow-lg cursor-pointer ${language === 'ar' ? '-left-3' : '-right-3'
          }`}
        title={isCollapsed ? t('expand_menu') : t('collapse_menu')}
      >
        {language === 'ar' ? (
          isCollapsed ? (
            <ChevronLeft size={14} />
          ) : (
            <ChevronRight size={14} />
          )
        ) : isCollapsed ? (
          <ChevronRight size={14} />
        ) : (
          <ChevronLeft size={14} />
        )}
      </button>

      <div className={`p-4 md:p-6 flex items-center gap-3 border-b border-slate-700 ${isCollapsed ? 'justify-center' : ''}`}>
        <div className="bg-gradient-to-tr from-blue-600 to-purple-600 p-2 rounded-lg shadow-lg shadow-blue-900/50 shrink-0">
          <Sparkles size={24} className="text-white animate-pulse" />
        </div>
        <h1 className={`font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-white transition-opacity duration-200 ${isCollapsed ? 'hidden opacity-0' : 'block opacity-100'}`}>
          {t('AI Invoicer')}
        </h1>
      </div>

      {/* Main navigation section - قسم التنقلات الرئيسي */}
      <div className="flex-1 flex flex-col justify-between">
        <nav className="p-4 gap-2 flex flex-col">
          <NavItem icon={<LayoutDashboard size={20} />} label={t('dashboard')} isCollapsed={isCollapsed} active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} language={language} />
          <NavItem icon={<MessageSquare size={20} />} label={t('chat_assistant')} isCollapsed={isCollapsed} active={activeTab === 'chat'} onClick={() => setActiveTab('chat')} language={language} />
          <NavItem icon={<FileText size={20} />} label={t('invoices_log')} isCollapsed={isCollapsed} active={activeTab === 'invoices'} onClick={() => setActiveTab('invoices')} language={language} />
          <NavItem icon={<Users size={20} />} label={t('employees_management')} isCollapsed={isCollapsed} active={activeTab === 'employees'} onClick={() => setActiveTab('employees')} language={language} />
          <NavItem icon={<Package size={20} />} label={t('products_and_items')} isCollapsed={isCollapsed} active={activeTab === 'products'} onClick={() => setActiveTab('products')} language={language} />

          {/* Unified Corrections Module */}
          <NavItem icon={<AlertCircle size={20} />} label={t('corrections')} isCollapsed={isCollapsed} active={activeTab === 'corrections'} onClick={() => setActiveTab('corrections')} language={language} />

          {/* New Sections */}
          <NavItem icon={<ShoppingBag size={20} />} label={t('sales')} isCollapsed={isCollapsed} active={activeTab === 'sales'} onClick={() => setActiveTab('sales')} language={language} />
          <NavItem icon={<Truck size={20} />} label={t('suppliers')} isCollapsed={isCollapsed} active={activeTab === 'suppliers'} onClick={() => setActiveTab('suppliers')} language={language} />
          <NavItem icon={<Receipt size={20} />} label={t('expenses')} isCollapsed={isCollapsed} active={activeTab === 'expenses'} onClick={() => setActiveTab('expenses')} language={language} />
          <NavItem icon={<Calculator size={20} />} label={t('accounting')} isCollapsed={isCollapsed} active={activeTab === 'accounting'} onClick={() => setActiveTab('accounting')} language={language} />
          <NavItem icon={<BarChart3 size={20} />} label={t('reports')} isCollapsed={isCollapsed} active={activeTab === 'reports'} onClick={() => setActiveTab('reports')} language={language} />
          <NavItem icon={<PiggyBank size={20} />} label={t('savings')} isCollapsed={isCollapsed} active={activeTab === 'savings'} onClick={() => setActiveTab('savings')} language={language} />
          <NavItem icon={<ShieldCheck size={20} />} label={t('guarantees')} isCollapsed={isCollapsed} active={activeTab === 'guarantees'} onClick={() => setActiveTab('guarantees')} language={language} />

          <NavItem icon={<Shield size={20} />} label={t('permissions_management')} isCollapsed={isCollapsed} active={activeTab === 'permissions'} onClick={() => setActiveTab('permissions')} language={language} />
          {currentUser.role === 'manager' && (
            <NavItem icon={<BookCopy size={20} />} label={t('normalization_logs')} isCollapsed={isCollapsed} active={activeTab === 'normalization_logs'} onClick={() => setActiveTab('normalization_logs')} language={language} />
          )}
          <NavItem icon={<SlidersHorizontal size={20} />} label={t('settings')} isCollapsed={isCollapsed} active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} language={language} />
        </nav>
      </div>

      <div className="p-4 border-t border-slate-700">
        {/* Theme Toggle - تبديل الثيم */}
        <button
          onClick={toggleTheme}
          title={theme === 'dark' ? t('light_mode') : t('dark_mode')}
          className={`w-full flex items-center gap-3 transition-all duration-200 p-2 rounded-lg hover:bg-slate-800 mb-3 ${isCollapsed ? 'justify-center' : ''}`}
        >
          {theme === 'dark' ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-blue-400" />}
          <span className={`font-medium transition-all duration-200 ${isCollapsed ? 'hidden w-0 overflow-hidden' : 'block w-auto text-slate-300'}`}>
            {theme === 'dark' ? t('light_mode') : t('dark_mode')}
          </span>
        </button>

        {/* Language Toggle - تبديل اللغة */}
        <button
          onClick={toggleLanguage}
          title={language === 'ar' ? t('english') : t('arabic')}
          className={`w-full flex items-center gap-3 transition-all duration-200 p-2 rounded-lg hover:bg-slate-800 mb-3 ${isCollapsed ? 'justify-center' : ''}`}
        >
          <Globe size={20} className="text-gray-400" />
          <span className={`font-medium transition-all duration-200 ${isCollapsed ? 'hidden w-0 overflow-hidden' : 'block w-auto text-slate-300'}`}>
            {language === 'ar' ? t('english') : t('arabic')}
          </span>
        </button>

        <div
          onClick={() => setActiveTab('profile')}
          title={t('view_profile')}
          className={`w-full flex items-center gap-3 transition-all duration-200 p-2 rounded-lg hover:bg-slate-800 ${isCollapsed ? 'justify-center' : ''} ${activeTab === 'profile' ? 'bg-white/10' : ''} cursor-pointer`}
          role="button"
          tabIndex="0"
        >
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shrink-0 bg-cover bg-center" style={{ backgroundImage: `url(${currentUser.profilePic})` }}>
            {!currentUser.profilePic && <span className="font-bold text-lg">{currentUser.name.charAt(0).toUpperCase()}</span>}
          </div>
          <div className={`flex-1 transition-opacity duration-200 ${isCollapsed ? 'hidden opacity-0' : 'block opacity-100'}`}>
            <p className="font-semibold text-sm text-white truncate">{currentUser.name}</p>
            <p className="text-xs text-slate-400 truncate">{currentUser.email}</p>
          </div>
          <button onClick={(e) => { e.stopPropagation(); onLogout(); }} title={t('logout')} className={`text-slate-400 hover:text-red-400 transition-colors p-2 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, isCollapsed, active, onClick, language }) => (
  <button
    onClick={onClick}
    className={`
      flex items-center gap-3 p-3 rounded-xl transition-all duration-300 group relative overflow-hidden
      ${active
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 translate-x-1 border border-blue-500'
        : 'text-slate-400 hover:bg-slate-800 hover:text-blue-400 hover:translate-x-1 border border-transparent'
      }
      ${isCollapsed ? 'justify-center w-full' : 'w-full'}
    `}
    title={isCollapsed ? label : ''}
  >
    {/* Active indicator line */}
    {active && !isCollapsed && (
      <div className={`absolute top-1/2 -translate-y-1/2 w-1 h-8 bg-white/20 rounded-full ${language === 'ar' ? 'right-0' : 'left-0'}`} />
    )}

    <div className={`shrink-0 z-10 transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>{icon}</div>

    {!isCollapsed && (
      <span className={`font-medium whitespace-nowrap transition-all duration-200 z-10 ${isCollapsed ? 'hidden w-0 overflow-hidden' : 'block w-auto'}`}>
        {label}
      </span>
    )}

    {isCollapsed && (
      <div className={`absolute top-1/2 -translate-y-1/2 px-3 py-1.5 bg-slate-950 border border-slate-700 text-slate-200 text-xs font-medium rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-30 ${language === 'ar' ? 'right-full mr-4 translate-x-2 group-hover:translate-x-0' : 'left-full ml-4 -translate-x-2 group-hover:translate-x-0'
        }`}>
        {label}
        <div className={`absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-slate-950 border-slate-700 transform rotate-45 ${language === 'ar' ? '-right-1 border-t border-r' : '-left-1 border-l border-b'
          }`}></div>
      </div>
    )}
  </button>
);

export default Sidebar;
