import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    FileText,
    Filter,
    TrendingUp,
    DollarSign,
    Wallet,
    PieChart,
    ShoppingCart,
    ShieldCheck,
    AlertTriangle,
    XCircle,
    CheckCircle
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { useSettings } from './SettingsContext';

const ReportsPage = () => {
    const { t, i18n } = useTranslation();
    const { formatCurrency } = useSettings();
    const [activeFilter, setActiveFilter] = useState('month');

    // Mock Data for Charts
    const dailyPerformanceData = [
        { name: 'Sat', value: 4000 },
        { name: 'Sun', value: 3000 },
        { name: 'Mon', value: 5000 },
        { name: 'Tue', value: 2780 },
        { name: 'Wed', value: 1890 },
        { name: 'Thu', value: 6390 },
        { name: 'Fri', value: 3490 },
    ];

    // Mock Stats
    const stats = {
        totalRevenue: 250000,
        totalExpenses: 45000,
        netProfit: 205000,
        profitMargin: 82, // Percentage
        purchaseCosts: 89000,
        operatingExpenses: 12000,
        salaries: 33000,
        totalPurchases: 89000,
        purchasesCount: 45,
        avgDailyPurchases: 2500,
        activeDays: 18,
        totalGuarantees: 150,
        activeGuarantees: 120,
        expiringSoon: 20,
        expired: 10
    };

    return (
        <div className="flex-1 bg-gray-50 dark:bg-slate-900 p-4 md:p-8 overflow-y-auto">
            {/* Header & Filter Bar */}
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-8 gap-4 animate-fade-in">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
                        <div className="bg-indigo-600 p-2 rounded-lg text-white">
                            <FileText size={24} />
                        </div>
                        {t('reports_dashboard')}
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 ml-1">{t('reports_overview')}</p>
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

            {/* Top 4 Key Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                {/* Revenue */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 group hover:shadow-md transition-all">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400">
                            <DollarSign size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('revenue')}</p>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(stats.totalRevenue)}</h3>
                        </div>
                    </div>
                </div>
                {/* Expenses */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 group hover:shadow-md transition-all">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-xl text-red-600 dark:text-red-400">
                            <Wallet size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('expenses')}</p>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(stats.totalExpenses)}</h3>
                        </div>
                    </div>
                </div>
                {/* Net Profit */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 group hover:shadow-md transition-all">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl text-emerald-600 dark:text-emerald-400">
                            <TrendingUp size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('net_profit')}</p>
                            <h3 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(stats.netProfit)}</h3>
                        </div>
                    </div>
                </div>
                {/* Profit Margin */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 group hover:shadow-md transition-all">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl text-purple-600 dark:text-purple-400">
                            <PieChart size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('profit_margin')}</p>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.profitMargin}% <span className="text-xs font-normal text-gray-400">({t('of_sales')})</span></h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* Profit & Loss + Chart Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

                {/* Profit & Loss Report */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex items-center gap-2">
                        <div className="bg-emerald-100 dark:bg-emerald-900/30 p-2 rounded-lg text-emerald-600 dark:text-emerald-400">
                            <FileText size={20} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white">{t('profit_loss_report')}</h3>
                    </div>
                    <div className="p-6 space-y-6">
                        {/* Revenue Block */}
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <h4 className="font-semibold text-gray-700 dark:text-gray-200">{t('revenue')}</h4>
                                <span className="font-bold text-gray-900 dark:text-white">{formatCurrency(stats.totalRevenue)}</span>
                            </div>
                            <div className="pl-4 border-l-2 border-gray-100 dark:border-slate-700 space-y-2">
                                <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                                    <span>{t('sales')}</span>
                                    <span>{formatCurrency(stats.totalRevenue)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Expenses Block */}
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <h4 className="font-semibold text-gray-700 dark:text-gray-200">{t('expenses')}</h4>
                                <span className="font-bold text-red-500">-{formatCurrency(stats.totalExpenses + stats.purchaseCosts)}</span>
                            </div>
                            <div className="pl-4 border-l-2 border-gray-100 dark:border-slate-700 space-y-2">
                                <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                                    <span>{t('purchase_costs')}</span>
                                    <span>{formatCurrency(stats.purchaseCosts)}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                                    <span>{t('operating_expenses')}</span>
                                    <span>{formatCurrency(stats.operatingExpenses)}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                                    <span>{t('salaries_fixed')}</span>
                                    <span>{formatCurrency(stats.salaries)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Net Profit Block */}
                        <div className="pt-4 border-t border-gray-100 dark:border-slate-700">
                            <div className="flex justify-between items-center bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-xl">
                                <div>
                                    <h4 className="font-bold text-emerald-700 dark:text-emerald-400">{t('net_profit')}</h4>
                                    <span className="text-xs text-emerald-600/70 dark:text-emerald-400/70">{t('profit_margin')}: {stats.profitMargin}%</span>
                                </div>
                                <span className="text-xl font-bold text-emerald-700 dark:text-emerald-400">{formatCurrency(stats.netProfit)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Daily Performance Chart */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white">{t('daily_performance')}</h3>
                        <span className="text-xs font-medium text-gray-400 bg-gray-100 dark:bg-slate-700 px-2 py-1 rounded-lg">Last 7 Days</span>
                    </div>
                    <div className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={dailyPerformanceData}>
                                <defs>
                                    <linearGradient id="colorPerf" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={i18n.language === 'dark' ? '#334155' : '#e2e8f0'} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Area type="monotone" dataKey="value" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#colorPerf)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Bottom Reports: Purchases & Guarantees */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>

                {/* Purchases Report */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-6">
                    <div className="flex items-center gap-2 mb-6 border-b border-gray-100 dark:border-slate-700 pb-4">
                        <div className="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-lg text-orange-600 dark:text-orange-400">
                            <ShoppingCart size={20} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white">{t('purchases_report')}</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-gray-50 dark:bg-slate-700/30 rounded-xl">
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{t('total_purchases')}</p>
                            <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(stats.totalPurchases)}</p>
                        </div>
                        <div className="p-4 bg-gray-50 dark:bg-slate-700/30 rounded-xl">
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{t('total_purchases_count')}</p>
                            <p className="text-lg font-bold text-gray-900 dark:text-white">{stats.purchasesCount}</p>
                        </div>
                        <div className="p-4 bg-gray-50 dark:bg-slate-700/30 rounded-xl">
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{t('avg_daily_purchases')}</p>
                            <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(stats.avgDailyPurchases)}</p>
                        </div>
                        <div className="p-4 bg-gray-50 dark:bg-slate-700/30 rounded-xl">
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{t('days_with_purchases')}</p>
                            <p className="text-lg font-bold text-gray-900 dark:text-white">{stats.activeDays}</p>
                        </div>
                    </div>
                </div>

                {/* Guarantees Report */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-6">
                    <div className="flex items-center gap-2 mb-6 border-b border-gray-100 dark:border-slate-700 pb-4">
                        <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg text-blue-600 dark:text-blue-400">
                            <ShieldCheck size={20} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white">{t('guarantees_report')}</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl border border-blue-100 dark:border-blue-900/20">
                            <div className="flex items-center gap-2 mb-1">
                                <ShieldCheck size={14} className="text-blue-500" />
                                <p className="text-xs text-blue-600 dark:text-blue-400">{t('total_guarantees')}</p>
                            </div>
                            <p className="text-xl font-bold text-blue-700 dark:text-blue-300">{stats.totalGuarantees}</p>
                        </div>
                        <div className="p-4 bg-emerald-50 dark:bg-emerald-900/10 rounded-xl border border-emerald-100 dark:border-emerald-900/20">
                            <div className="flex items-center gap-2 mb-1">
                                <CheckCircle size={14} className="text-emerald-500" />
                                <p className="text-xs text-emerald-600 dark:text-emerald-400">{t('active_guarantees')}</p>
                            </div>
                            <p className="text-xl font-bold text-emerald-700 dark:text-emerald-300">{stats.activeGuarantees}</p>
                        </div>
                        <div className="p-4 bg-amber-50 dark:bg-amber-900/10 rounded-xl border border-amber-100 dark:border-amber-900/20">
                            <div className="flex items-center gap-2 mb-1">
                                <AlertTriangle size={14} className="text-amber-500" />
                                <p className="text-xs text-amber-600 dark:text-amber-400">{t('expiring_soon')}</p>
                            </div>
                            <p className="text-xl font-bold text-amber-700 dark:text-amber-300">{stats.expiringSoon}</p>
                        </div>
                        <div className="p-4 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/20">
                            <div className="flex items-center gap-2 mb-1">
                                <XCircle size={14} className="text-red-500" />
                                <p className="text-xs text-red-600 dark:text-red-400">{t('expired')}</p>
                            </div>
                            <p className="text-xl font-bold text-red-700 dark:text-red-300">{stats.expired}</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ReportsPage;
