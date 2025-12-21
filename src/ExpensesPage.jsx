import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Wallet,
    Search,
    Plus,
    Filter,
    ArrowUpRight,
    ArrowDownRight,
    Calendar,
    Receipt
} from 'lucide-react';
import { useSettings } from './SettingsContext';

const ExpensesPage = () => {
    const { t, i18n } = useTranslation();
    const { formatCurrency } = useSettings();
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('month');

    // Mock Data
    const expenses = useMemo(() => [
        { id: 1, description: "Office Rent", amount: 5000, date: "2024-10-01", category: "Rent" },
        { id: 2, description: "Electricity Bill", amount: 1200, date: "2024-10-05", category: "Utilities" },
        { id: 3, description: "Internet Subscription", amount: 400, date: "2024-10-05", category: "Utilities" },
        { id: 4, description: "Staff Bonuses", amount: 3000, date: "2024-10-10", category: "Salaries" },
        { id: 5, description: "Office Supplies", amount: 850, date: "2024-10-12", category: "Supplies" },
        { id: 6, description: "Maintenance", amount: 600, date: "2024-10-15", category: "Maintenance" },
    ], []);

    // Filter Logic (Mock implementation)
    const filteredExpenses = useMemo(() => {
        return expenses.filter(e =>
            e.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [expenses, searchQuery]);

    // Stats
    const stats = useMemo(() => {
        const total = filteredExpenses.reduce((acc, e) => acc + e.amount, 0);
        const count = filteredExpenses.length;
        return { total, count };
    }, [filteredExpenses]);

    return (
        <div className="flex-1 bg-gray-50 dark:bg-slate-900 p-4 md:p-8 overflow-y-auto">
            {/* Header & Filter Bar */}
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-8 gap-4 animate-fade-in">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
                        <div className="bg-red-600 p-2 rounded-lg text-white">
                            <Wallet size={24} />
                        </div>
                        {t('expenses')}
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 ml-1">{t('financial_overview')}</p>
                </div>

                <div className="w-full xl:w-auto bg-white dark:bg-slate-800 p-1.5 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 flex flex-wrap items-center gap-1">
                    <div className="hidden sm:flex items-center gap-2 px-3 pl-2 border-l border-gray-100 dark:border-slate-700 ml-1">
                        <Filter size={16} className="text-gray-400" />
                        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{t('filter_label')}</span>
                    </div>
                    {['all', 'year', 'month', 'week', 'today', 'custom'].map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 md:whitespace-nowrap ${activeFilter === filter
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700 hover:text-gray-900 dark:hover:text-white'
                                }`}
                        >
                            {t(`filter_${filter}`)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                {/* Total Expenses */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex items-center gap-4 group hover:shadow-md transition-all duration-300">
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-xl text-red-600 dark:text-red-400">
                        <Wallet size={32} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('total_expenses')}</p>
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{formatCurrency(stats.total)}</h3>
                    </div>
                </div>

                {/* Expenses Count */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex items-center gap-4 group hover:shadow-md transition-all duration-300">
                    <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl text-orange-600 dark:text-orange-400">
                        <Receipt size={32} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('expenses_count')}</p>
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{stats.count}</h3>
                    </div>
                </div>
            </div>

            {/* Actions & Search */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="relative w-full md:max-w-md group">
                    <Search className={`absolute ${i18n.language === 'ar' ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors`} size={20} />
                    <input
                        type="text"
                        placeholder={t('search_expenses_placeholder')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={`w-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl py-3 ${i18n.language === 'ar' ? 'pr-10 pl-4' : 'pl-10 pr-4'} text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-sm group-hover:shadow-md`}
                    />
                </div>

                <button className="w-full md:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-all shadow-sm hover:shadow-md font-medium">
                    <Plus size={20} />
                    {t('add_new_expense')}
                </button>
            </div>

            {/* Expenses List */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-slate-700/50 border-b border-gray-100 dark:border-slate-700">
                                <th className={`p-4 text-sm font-semibold text-gray-500 dark:text-gray-400 ${i18n.language === 'ar' ? 'text-right' : 'text-left'}`}>{t('description')}</th>
                                <th className={`p-4 text-sm font-semibold text-gray-500 dark:text-gray-400 ${i18n.language === 'ar' ? 'text-right' : 'text-left'}`}>{t('category')}</th>
                                <th className={`p-4 text-sm font-semibold text-gray-500 dark:text-gray-400 ${i18n.language === 'ar' ? 'text-right' : 'text-left'}`}>{t('date')}</th>
                                <th className={`p-4 text-sm font-semibold text-gray-500 dark:text-gray-400 ${i18n.language === 'ar' ? 'text-right' : 'text-left'}`}>{t('amount')}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                            {filteredExpenses.map((expense) => (
                                <tr key={expense.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors group">
                                    <td className="p-4">
                                        <div className="font-medium text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{expense.description}</div>
                                    </td>
                                    <td className="p-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300">
                                            {expense.category}
                                        </span>
                                    </td>
                                    <td className="p-4 text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                                        <Calendar size={14} />
                                        {expense.date}
                                    </td>
                                    <td className="p-4 font-bold text-gray-900 dark:text-white">
                                        {formatCurrency(expense.amount)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ExpensesPage;
