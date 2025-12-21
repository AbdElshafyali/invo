import React, { useState, useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage.js';
import { Sparkles, Calendar } from 'lucide-react';

import AuthScreen from './AuthScreen.jsx';
import Sidebar from './Sidebar.jsx';
import ChatInterface from './ChatInterface.jsx';
import InvoicesDashboard from './InvoicesDashboard.jsx';
import ProfilePage from './ProfilePage.jsx';
import EmployeesPage from './EmployeesPage.jsx';
import PermissionsPage from './PermissionsPage.jsx';
import ProductsPage from './ProductsPage.jsx';
import ProductNormalizationPage from './ProductNormalizationPage.jsx';
import NormalizationLogPage from './NormalizationLogPage.jsx';
import InvoiceMatchingPage from './InvoiceMatchingPage.jsx';
import DashboardPage from './DashboardPage.jsx';
import SettingsPage from './SettingsPage.jsx';
import CorrectionsLayout from './CorrectionsLayout.jsx';
import SalesPage from './SalesPage.jsx';
import ProductsManagementPage from './ProductsManagementPage.jsx';
import SuppliersPage from './SuppliersPage.jsx';
import ExpensesPage from './ExpensesPage.jsx';
import AccountingPage from './AccountingPage.jsx';
import ReportsPage from './ReportsPage.jsx';
import SavingsPage from './SavingsPage.jsx';
import GuaranteesPage from './GuaranteesPage.jsx';
import { ThemeProvider, useTheme } from './components/ThemeContext';
import { NotificationProvider } from './components/NotificationContext';
import { SettingsProvider, useSettings } from './SettingsContext';
import { useTranslation } from 'react-i18next';

const InvoiceBotApp = () => {
  const [users, setUsers] = useLocalStorage('users_db', []);
  const [currentUser, setCurrentUser] = useLocalStorage('currentUser', null);

  if (!currentUser) {
    return <AuthScreen
      onLoginSuccess={setCurrentUser}
      users={users}
      setUsers={setUsers}
    />;
  }

  return (
    <ThemeProvider>
      <NotificationProvider>
        <SettingsProvider>
          <MainApp
            currentUser={currentUser}
            setCurrentUser={setCurrentUser}
            users={users}
            setUsers={setUsers}
          />
        </SettingsProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
};

const MainApp = ({ currentUser, setCurrentUser, users, setUsers }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeSubTab, setActiveSubTab] = useState('products'); // For Corrections Module
  const [statsDateFilter, setStatsDateFilter] = useState('month'); // State for the new filter
  const { theme } = useTheme();
  const { language } = useSettings();
  const { t, i18n } = useTranslation();

  const handleLogout = () => {
    setCurrentUser(null);
    // في التطبيق الحقيقي، هنا المفروض نبعت طلب للباك إند عشان يسجل الخروج من ناحية السيرفر كمان
    // زي مثلاً: await axios.post('/api/logout');
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    i18n.changeLanguage(language);
  }, [language, i18n]);

  const [invoices, setInvoices] = useLocalStorage(`invoices_${currentUser.id}`, []);
  const [messages, setMessages] = useLocalStorage(`messages_${currentUser.id}`, [
    {
      id: 1,
      sender: 'bot',
      text: `أهلاً بك يا ${currentUser.nickname || currentUser.name}! أنا مساعدك الذكي ✨.`,
      type: 'text'
    }
  ]);
  const [employees, setEmployees] = useLocalStorage('employees_db', []);
  const [products, setProducts] = useLocalStorage('products_db', []);
  const [normalizationLogs, setNormalizationLogs] = useLocalStorage('normalization_logs_db', []);

  useEffect(() => {
    if (products && products.length > 0) {
      console.warn('بنمسح بيانات المنتجات القديمة من الـ localStorage بناءً على طلب اليوزر.');
      localStorage.removeItem('products_db');
      setProducts([]);
    }
  }, []);

  useEffect(() => {
    if (employees && employees.length > 0) {
      console.warn('بنمسح بيانات الموظفين القديمة من الـ localStorage بناءً على طلب اليوزر.');
      localStorage.removeItem('employees_db');
      setEmployees([]);
    }
  }, []);

  const addInvoice = (invoiceData) => {
    setInvoices(prev => [invoiceData, ...prev]);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage employees={employees} products={products} invoices={invoices} />;
      case 'chat':
        return <ChatInterface
          messages={messages}
          setMessages={setMessages}
          addInvoice={addInvoice}
          invoices={invoices}
          currentUser={currentUser}
        />;
      case 'invoices':
        return <InvoicesDashboard invoices={invoices} />;
      case 'profile':
        return <ProfilePage currentUser={currentUser} setCurrentUser={setCurrentUser} />;
      case 'employees':
        return <EmployeesPage employees={employees} setEmployees={setEmployees} normalizationLogs={normalizationLogs} />;
      case 'permissions':
        return <PermissionsPage users={users} setUsers={setUsers} />;
      case 'products':
        return <ProductsManagementPage products={products} setProducts={setProducts} />;
      case 'corrections':
        // Dynamic Header Data based on active tab
        let headerStats = [];

        if (activeSubTab === 'invoices') {
          headerStats = [
            { label: 'total_invoices', value: invoices.length, icon: 'FileText', color: 'blue' },
            { label: 'total_amounts', value: new Intl.NumberFormat('ar-EG', { style: 'currency', currency: 'EGP' }).format(invoices.reduce((acc, inv) => acc + (inv.total || 0), 0)), icon: 'DollarSign', color: 'green' },
            { label: 'purchases', value: new Intl.NumberFormat('ar-EG', { style: 'currency', currency: 'EGP' }).format(invoices.reduce((acc, inv) => acc + (inv.total || 0), 0) * 0.8), icon: 'ShoppingCart', color: 'purple' }, // Example estimation
            { label: 'sales', value: new Intl.NumberFormat('ar-EG', { style: 'currency', currency: 'EGP' }).format(invoices.reduce((acc, inv) => acc + (inv.total || 0), 0) * 1.2), icon: 'Tag', color: 'orange' } // Example estimation
          ];
        } else {
          // Default stats for other tabs (Products, Unlinked, Items)
          headerStats = [
            { label: 'total_corrections', value: 120, icon: 'LayoutDashboard', color: 'blue' },
            { label: 'unlinked_items', value: 15, icon: 'HelpCircle', color: 'amber' },
            { label: 'unified_products', value: products.length, icon: 'CheckCircle2', color: 'green' }
          ];
        }

        return (
          <CorrectionsLayout
            activeSubTab={activeSubTab}
            setActiveSubTab={setActiveSubTab}
            headerStats={headerStats}
            counts={{
              products: products.length,
              invoices: invoices.length,
              // For now, using placeholders for other counts until we lift their state
              unlinked: 0,
              items: 0
            }}
          >
            {activeSubTab === 'products' && <ProductsPage products={products} setProducts={setProducts} />}
            {activeSubTab === 'unlinked' && <ProductNormalizationPage products={products} setProducts={setProducts} currentUser={currentUser} />}
            {activeSubTab === 'items' && <PlaceholderPage title={t('items')} />}
            {activeSubTab === 'invoices' && <InvoiceMatchingPage products={products} setProducts={setProducts} invoices={invoices} setInvoices={setInvoices} currentUser={currentUser} />}
          </CorrectionsLayout>
        );
      case 'sales':
        return <SalesPage />;
      case 'suppliers':
        return <SuppliersPage />;
      case 'expenses':
        return <ExpensesPage />;
      case 'accounting':
        return <AccountingPage />;
      case 'reports':
        return <ReportsPage />;
      case 'savings':
        return <SavingsPage />;
      case 'guarantees':
        return <GuaranteesPage />;
      case 'normalization_logs':
        return currentUser.role === 'manager' ? <NormalizationLogPage /> : <DashboardPage employees={employees} products={products} invoices={invoices} />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage employees={employees} products={products} invoices={invoices} />;
    }
  }

  return (
    <div className={`flex h-screen font-sans overflow-hidden ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-gray-50 text-gray-800'}`}>
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      <main className="flex-1 flex flex-col h-full relative transition-all duration-300 overflow-hidden">
        <div key={activeTab} className="h-full w-full animate-fade-in flex flex-col">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

const PlaceholderPage = ({ title }) => (
  <div className="flex-1 flex items-center justify-center bg-gray-50 flex-col gap-4">
    <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center gap-4 text-center max-w-md">
      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
        <Sparkles size={32} />
      </div>
      <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
      <p className="text-gray-500">هذه الصفحة ستكون جاهزة قريباً بكل ميزاتها الذكية ✨.</p>
    </div>
  </div>
);

export default InvoiceBotApp;