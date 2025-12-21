import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    PieChart,
    TrendingUp,
    TrendingDown,
    DollarSign,
    Filter,
    ShoppingCart,
    Wallet,
    BarChart3
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar
} from 'recharts';
import { useSettings } from './SettingsContext';

const AccountingPage = () => {
    const { t, i18n } = useTranslation();
    const { formatCurrency } = useSettings();
    const [activeFilter, setActiveFilter] = useState('month');

    // Mock Data
    const dailyPerformanceData = [
        { name: 'Sat', sales: 4000 },
        { name: 'Sun', sales: 3000 },
        { name: 'Mon', sales: 2000 },
        { name: 'Tue', sales: 2780 },
        { name: 'Wed', sales: 1890 },
        { name: 'Thu', sales: 2390 },
        { name: 'Fri', sales: 3490 },
    ];

    const dailyProfitData = [
        { name: 'Sat', profit: 1200 },
        { name: 'Sun', profit: 900 },
        { name: 'Mon', profit: 600 },
        { name: 'Tue', profit: 800 },
        { name: 'Wed', profit: 450 },
        { name: 'Thu', profit: 700 },
        { name: 'Fri', profit: 1100 },
    ];

    const stats = {
        totalSales: 154500,
        totalExpenses: 24300,
        totalPurchases: 89000,
        netProfit: 41200
    };

    return (
        <div className="flex-1 bg-gray-50 dark:bg-slate-900 p-4 md:p-8 overflow-y-auto">
            {/* Header & Filter Bar */}
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-8 gap-4 animate-fade-in">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
                        <div className="bg-purple-600 p-2 rounded-lg text-white">
                            <PieChart size={24} />
                        </div>
                        {t('accounting_dashboard')}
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

            {/* 4 Key Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                {/* Total Sales */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400">
                            <DollarSign size={24} />
                        </div>
                        <span className="text-xs font-semibold text-green-500 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full flex items-center gap-1">
                            <TrendingUp size={12} /> +12%
                        </span>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('total_sales')}</p>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(stats.totalSales)}</h3>
                    </div>
                </div>

                {/* Total Expenses */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-xl text-red-600 dark:text-red-400">
                            <Wallet size={24} />
                        </div>
                        <span className="text-xs font-semibold text-red-500 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded-full flex items-center gap-1">
                            <TrendingUp size={12} /> +5%
                        </span>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('total_expenses')}</p>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(stats.totalExpenses)}</h3>
                    </div>
                </div>

                {/* Total Purchases */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl text-orange-600 dark:text-orange-400">
                            <ShoppingCart size={24} />
                        </div>
                        <span className="text-xs font-semibold text-orange-500 bg-orange-50 dark:bg-orange-900/20 px-2 py-1 rounded-full flex items-center gap-1">
                            <TrendingDown size={12} /> -2%
                        </span>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('purchases')}</p>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(stats.totalPurchases)}</h3>
                    </div>
                </div>

                {/* Net Profit */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl text-emerald-600 dark:text-emerald-400">
                            <BarChart3 size={24} />
                        </div>
                        <span className="text-xs font-semibold text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-full flex items-center gap-1">
                            <TrendingUp size={12} /> +8%
                        </span>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('net_profit')}</p>
                        <h3 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(stats.netProfit)}</h3>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 mt-6">
                {/* Daily Sales Performance */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white">{t('daily_performance')}</h3>
                        <span className="text-xs font-medium text-gray-400 bg-gray-100 dark:bg-slate-700 px-2 py-1 rounded-lg">Last 7 Days</span>
                    </div>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={dailyPerformanceData}>
                                <defs>
                                    <linearGradient id="colorSalesAcc" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={i18n.language === 'dark' ? '#334155' : '#e2e8f0'} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Area type="monotone" dataKey="sales" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorSalesAcc)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Daily Profit Performance */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white">{t('daily_profit')}</h3>
                        <span className="text-xs font-medium text-gray-400 bg-gray-100 dark:bg-slate-700 px-2 py-1 rounded-lg">Last 7 Days</span>
                    </div>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dailyProfitData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={i18n.language === 'dark' ? '#334155' : '#e2e8f0'} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <Tooltip
                                    cursor={{ fill: 'transparent' }}
                                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Bar dataKey="profit" fill="#10B981" radius={[6, 6, 0, 0]} barSize={20} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Summary Section */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 animate-slide-up" style={{ animationDelay: '0.4s' }}>
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
                    <div className="w-1 h-6 bg-blue-600 rounded-full"></div>
                    {t('period_summary')}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Revenue */}
                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-slate-700/30 border border-gray-100 dark:border-slate-700">
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{t('total_revenue')}</p>
                        <p className="text-xl font-bold text-blue-600 dark:text-blue-400">{formatCurrency(stats.totalSales)}</p>
                    </div>

                    {/* Costs */}
                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-slate-700/30 border border-gray-100 dark:border-slate-700">
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{t('total_costs')}</p>
                        <p className="text-xl font-bold text-gray-800 dark:text-gray-300">
                            {formatCurrency(stats.totalExpenses + stats.totalPurchases)}
                        </p>
                    </div>

                    {/* Net */}
                    <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/20">
                        <p className="text-sm text-emerald-600 dark:text-emerald-400 mb-2">{t('net_profit_loss')}</p>
                        <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(stats.netProfit)}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountingPage;
