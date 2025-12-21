import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Shield,
  Users,
  Lock,
  Check,
  X,
  MoreVertical,
  Save
} from 'lucide-react';
import { useSettings } from './SettingsContext';

const PermissionsPage = () => {
  const { t } = useTranslation();
  const [activeRole, setActiveRole] = useState('Manager');

  // Mock Roles & Permissions
  const [roles, setRoles] = useState([
    { id: 1, name: "Admin", usersCount: 2 },
    { id: 2, name: "Manager", usersCount: 3 },
    { id: 3, name: "Accountant", usersCount: 1 },
    { id: 4, name: "Sales Agent", usersCount: 5 },
  ]);

  const [permissions, setPermissions] = useState({
    'Manager': {
      dashboard: { view: true, edit: true },
      sales: { view: true, edit: true, delete: false },
      products: { view: true, edit: true, delete: false },
      invoices: { view: true, edit: true, delete: false },
      users: { view: true, edit: true, delete: false },
      settings: { view: true, edit: false },
    },
    'Accountant': {
      dashboard: { view: true, edit: false },
      sales: { view: true, edit: false, delete: false },
      products: { view: true, edit: false, delete: false },
      invoices: { view: true, edit: true, delete: false },
      users: { view: false, edit: false, delete: false },
      settings: { view: false, edit: false },
    },
    'Sales Agent': {
      dashboard: { view: true, edit: false },
      sales: { view: true, edit: true, delete: false },
      products: { view: true, edit: false, delete: false },
      invoices: { view: true, edit: true, delete: false },
      users: { view: false, edit: false, delete: false },
      settings: { view: false, edit: false },
    }
  });

  const modules = [
    { id: 'dashboard', label: t('dashboard') },
    { id: 'sales', label: t('sales') },
    { id: 'products', label: t('products') },
    { id: 'invoices', label: t('invoices') },
    { id: 'users', label: t('employees_management') },
    { id: 'settings', label: t('settings') },
  ];

  const actions = [
    { id: 'view', label: t('action_view') },
    { id: 'edit', label: t('action_edit') },
    { id: 'delete', label: t('action_delete') },
  ];

  const togglePermission = (module, action) => {
    setPermissions(prev => ({
      ...prev,
      [activeRole]: {
        ...prev[activeRole],
        [module]: {
          ...prev[activeRole][module],
          [action]: !prev[activeRole][module]?.[action]
        }
      }
    }));
  };

  return (
    <div className="flex-1 bg-gray-50 dark:bg-slate-900 p-4 md:p-8 overflow-y-auto">
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <Lock size={24} />
          </div>
          {t('permissions_management')}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 ml-1">{t('permissions_subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* Roles List */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden h-fit animate-slide-up">
          <div className="p-4 border-b border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-700/50">
            <h3 className="font-bold text-gray-800 dark:text-white">{t('roles')}</h3>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-slate-700">
            {roles.map(role => (
              <button
                key={role.id}
                onClick={() => setActiveRole(role.name === 'Admin' ? 'Manager' : role.name)} // Prevent editing Admin for demo
                disabled={role.name === 'Admin'}
                className={`w-full text-left p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors ${activeRole === role.name ? 'bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-indigo-500' : ''} ${role.name === 'Admin' ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                <div>
                  <p className={`font-medium ${activeRole === role.name ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-700 dark:text-gray-300'}`}>{role.name}</p>
                  <p className="text-xs text-gray-400">{role.usersCount} {t('users')}</p>
                </div>
                {role.name === 'Admin' && <Shield size={16} className="text-amber-500" />}
              </button>
            ))}
          </div>
          <div className="p-4 border-t border-gray-100 dark:border-slate-700">
            <button className="w-full py-2 text-sm font-bold text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-900/50 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors">
              + {t('add_new_role')}
            </button>
          </div>
        </div>

        {/* Permissions Matrix */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden animate-slide-up" style={{ animationDelay: '0.1s' }}>

          <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex flex-wrap justify-between items-center gap-4">
            <div>
              <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
                {activeRole} <span className="text-gray-400 font-normal text-base">Permissions</span>
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t('configure_access_level')}</p>
            </div>
            <button className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-xl hover:bg-indigo-700 transition-all shadow-sm">
              <Save size={18} /> {t('save_changes')}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-slate-700/50 border-b border-gray-100 dark:border-slate-700">
                  <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400 w-1/3">{t('module')}</th>
                  {actions.map(action => (
                    <th key={action.id} className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400 text-center capitalize">
                      {action.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                {modules.map(module => (
                  <tr key={module.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="p-4 font-medium text-gray-800 dark:text-white flex items-center gap-3">
                      {module.label}
                    </td>
                    {actions.map(action => {
                      const isEnabled = permissions[activeRole]?.[module.id]?.[action.id];

                      // Some combinations might not make sense (e.g., delete dashboard), so we can disable them visually
                      const isApplicable = !(module.id === 'dashboard' && (action.id === 'delete' || action.id === 'edit'));

                      return (
                        <td key={action.id} className="p-4 text-center">
                          {isApplicable ? (
                            <button
                              onClick={() => togglePermission(module.id, action.id)}
                              className={`w-12 h-6 rounded-full relative transition-colors duration-200 ease-in-out ${isEnabled ? 'bg-indigo-500' : 'bg-gray-200 dark:bg-slate-600'}`}
                            >
                              <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full shadow-sm transition-transform duration-200 ease-in-out transform ${isEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
                            </button>
                          ) : (
                            <span className="text-gray-300 dark:text-slate-600">-</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PermissionsPage;