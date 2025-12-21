import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Settings,
  Bell,
  CreditCard,
  FileText,
  Database,
  Trash2,
  ToggleLeft,
  ToggleRight,
  Save,
  Plus,
  Edit2,
  AlertTriangle
} from 'lucide-react';
import { useSettings } from './SettingsContext';

const SettingsPage = () => {
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState('general');
  const [resetConfirmation, setResetConfirmation] = useState('');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const isRTL = i18n.language === 'ar';

  const tabs = [
    { id: 'general', label: t('settings_general'), icon: Settings },
    { id: 'notifications', label: t('settings_notifications'), icon: Bell },
    { id: 'payment', label: t('settings_payments'), icon: CreditCard },
    { id: 'invoices', label: t('settings_invoices'), icon: FileText },
    { id: 'data', label: t('settings_data'), icon: Database, danger: true },
  ];

  return (
    <div className="flex flex-1 h-full bg-gray-50 dark:bg-slate-900 overflow-hidden">

      {/* Settings Sidebar */}
      <aside
        className={`${isCollapsed ? 'w-20' : 'w-64'} bg-white dark:bg-slate-800 border-r dark:border-slate-700 border-gray-200 flex flex-col transition-all duration-300 relative z-10 shadow-sm ${isRTL ? 'border-l border-r-0' : ''}`}
      >
        {/* Toggle Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`absolute top-6 bg-blue-600 rounded-full p-1 text-white border-2 border-white dark:border-slate-800 hover:bg-blue-500 transition-all z-20 shadow-md cursor-pointer ${isRTL ? '-left-3' : '-right-3'}`}
        >
          {isRTL ? (
            isCollapsed ? <ToggleRight size={16} /> : <ToggleLeft size={16} />
          ) : (
            isCollapsed ? <ToggleLeft size={16} /> : <ToggleRight size={16} />
          )}
        </button>

        {/* Sidebar Header */}
        <div className={`p-6 flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''} border-b border-gray-100 dark:border-slate-700`}>
          <Settings size={28} className="text-blue-600 dark:text-blue-400 shrink-0" />
          <h1 className={`font-bold text-xl text-gray-800 dark:text-white transition-opacity duration-200 ${isCollapsed ? 'hidden opacity-0 w-0' : 'block opacity-100'}`}>
            {t('settings')}
          </h1>
        </div>

        {/* Navigation Tabs */}
        <nav className="p-3 space-y-2 flex-1 overflow-y-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group relative
                  ${isActive
                    ? `bg-blue-50 dark:bg-blue-900/20 ${tab.danger ? 'text-red-600 bg-red-50 dark:bg-red-900/20' : 'text-blue-600 dark:text-blue-400'}`
                    : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700/50 hover:text-gray-900 dark:hover:text-gray-200'
                  }
                  ${isCollapsed ? 'justify-center' : ''}
                `}
                title={isCollapsed ? tab.label : ''}
              >
                <Icon size={20} className={`shrink-0 ${isActive && tab.danger ? 'text-red-500' : ''}`} />

                <span className={`font-medium whitespace-nowrap transition-all duration-200 ${isCollapsed ? 'hidden opacity-0 w-0' : 'block opacity-100'}`}>
                  {tab.label}
                </span>

                {isActive && (
                  <div className={`absolute ${isRTL ? 'left-0' : 'right-0'} top-1/2 -translate-y-1/2 w-1 h-8 rounded-full ${tab.danger ? 'bg-red-500' : 'bg-blue-600'}`}></div>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto animate-fade-in">

          {/* Header Mobile Only (Optional, kept usually hidden on desktop if sidebar has title) */}
          <div className="md:hidden mb-6 flex items-center gap-3">
            <Settings size={24} className="text-gray-600 dark:text-gray-300" />
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">{t('settings')}</h2>
          </div>

          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-6 md:p-8 animate-fade-in">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
                <Settings size={20} className="text-blue-500" />
                {t('settings_general')}
              </h2>
              <div className="space-y-6 max-w-2xl">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('company_name')}</label>
                    <input type="text" className="w-full p-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('phone_label')}</label>
                      <input type="text" className="w-full p-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('email_label')}</label>
                      <input type="email" className="w-full p-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Currency</label>
                      <input type="text" defaultValue="SAR" className="w-full p-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white" disabled />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('tax_default')}</label>
                      <input type="number" defaultValue="15" className="w-full p-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white" />
                    </div>
                  </div>
                </div>
                <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-sm">
                  {t('save_general_settings')}
                </button>
              </div>
            </div>
          )}

          {/* Notifications Settings */}
          {activeTab === 'notifications' && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-6 md:p-8 animate-fade-in">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
                <Bell size={20} className="text-blue-500" />
                {t('settings_notifications')}
              </h2>
              <div className="space-y-8 max-w-2xl">
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl">
                  <span className="font-medium text-gray-900 dark:text-white">{t('notifications_toggle')}</span>
                  <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out bg-green-500 rounded-full cursor-pointer">
                    <span className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform transform translate-x-6`}></span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('warranty_alert_days')}</label>
                    <input type="number" defaultValue="30" className="w-full p-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('price_diff_threshold')}</label>
                    <input type="number" defaultValue="20" className="w-full p-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white" />
                  </div>
                </div>

                <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-sm">
                  {t('save_notification_settings')}
                </button>
              </div>
            </div>
          )}

          {/* Payment Methods */}
          {activeTab === 'payment' && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-6 md:p-8 animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                  <CreditCard size={20} className="text-blue-500" />
                  {t('payment_methods')}
                </h3>
                <button className="flex items-center gap-2 bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-emerald-600 transition-all">
                  <Plus size={16} /> {t('add_payment_method')}
                </button>
              </div>
              <div className="max-w-2xl space-y-3">
                {['Cash', 'Mada', 'HungerStation', 'Jahez', 'Kitea'].map((method, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 border border-gray-100 dark:border-slate-700 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${idx < 2 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                      <span className="font-medium text-gray-800 dark:text-white">{method}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                        <Edit2 size={16} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Invoice Settings */}
          {activeTab === 'invoices' && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-6 md:p-8 animate-fade-in">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
                <FileText size={20} className="text-blue-500" />
                {t('settings_invoices')}
              </h2>
              <div className="space-y-6 max-w-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('invoice_prefix')}</label>
                    <input type="text" defaultValue="INV" className="w-full p-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white font-mono uppercase" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('next_invoice_number')}</label>
                    <input type="number" defaultValue="001" className="w-full p-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white font-mono" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('default_payment_terms')}</label>
                  <select className="w-full p-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white">
                    <option>Cash on Delivery</option>
                    <option>Net 15</option>
                    <option>Net 30</option>
                  </select>
                </div>

                <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-sm">
                  {t('save_invoice_settings')}
                </button>
              </div>
            </div>
          )}

          {/* Data Reset (Danger Zone) */}
          {activeTab === 'data' && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-6 md:p-8 animate-fade-in">
              <div className="max-w-2xl border-2 border-red-100 dark:border-red-900/30 rounded-2xl p-6 bg-red-50/50 dark:bg-red-900/10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-red-100 dark:bg-red-900/30 p-2 rounded-lg text-red-600">
                    <AlertTriangle size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-red-700 dark:text-red-500">{t('danger_zone')}</h3>
                </div>

                <p className="text-red-600 dark:text-red-400 font-medium mb-4">{t('reset_data_warning')}</p>

                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-red-200 dark:border-red-900/40 mb-6">
                  <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    <li>{t('invoices')}</li>
                    <li>{t('products')}</li>
                    <li>{t('suppliers')}</li>
                    <li>{t('employees_plural')}</li>
                  </ul>
                </div>

                <div className="p-3 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-sm rounded-lg mb-6 border border-green-100 dark:border-green-900/30">
                  {t('data_wont_be_deleted')}
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300">{t('type_reset_data')}</label>
                  <input
                    type="text"
                    placeholder="تصفير البيانات"
                    value={resetConfirmation}
                    onChange={(e) => setResetConfirmation(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-300 dark:border-slate-600 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 outline-none bg-white dark:bg-slate-700"
                  />
                </div>

                <button
                  disabled={resetConfirmation !== 'تصفير البيانات' && resetConfirmation !== 'reset data'}
                  className="w-full mt-6 bg-red-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 rounded-xl font-bold hover:bg-red-700 transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  <Trash2 size={18} />
                  {t('reset_all_data_button')}
                </button>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default SettingsPage;