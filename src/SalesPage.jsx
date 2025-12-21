import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Calendar,
    Filter,
    TrendingUp,
    TrendingDown,
    DollarSign,
    FileText,
    Plus,
    ArrowUpRight,
    ArrowDownRight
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

const SalesPage = () => {
    const { t, i18n } = useTranslation();
    const { formatCurrency } = useSettings();
    const [activeFilter, setActiveFilter] = useState('month');
    const [customDateRange, setCustomDateRange] = useState({ start: '', end: '' });

    // Mock Data Generator roughly based on filters
    const salesData = useMemo(() => {
        // Generate flexible data for the chart
        const data = [
            { day: 'Sat', amount: 4000 },
            { day: 'Sun', amount: 3000 },
            { day: 'Mon', amount: 2000 },
            { day: 'Tue', amount: 2780 },
            { day: 'Wed', amount: 1890 },
            { day: 'Thu', amount: 2390 },
            { day: 'Fri', amount: 3490 },
        ];
        return data;
    }, [activeFilter]);

    // Mock Stats calculations
    const stats = useMemo(() => {
        const total = salesData.reduce((acc, curr) => acc + curr.amount, 0);
        const count = salesData.length * 15; // Mock record count
        const avg = total / salesData.length;
        const prevTotal = total * 0.85; // Mock comparison

        return { total, count, avg, prevTotal };
    }, [salesData]);

    const renderChangeIndicator = (current, previous) => {
        const change = ((current - previous) / previous) * 100;
        const isPositive = change >= 0;
        return (
            <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                {Math.abs(change).toFixed(1)}%
            </div>
        );
    };

    return (
        <div className="flex-1 bg-gray-50 dark:bg-slate-900 p-4 md:p-8 overflow-y-auto">
            {/* Header & Filter Bar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 animate-fade-in">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
                        <div className="bg-blue-600 p-2 rounded-lg">
                            <DollarSign className="text-white" size={24} />
                        </div>
                        {t('sales_dashboard')}
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 ml-1">{t('sales_overview')}</p>
                </div>

                <div className="bg-white dark:bg-slate-800 p-1.5 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 flex flex-wrap items-center gap-1">
                    <div className="flex items-center gap-2 px-3 pl-2 border-l border-gray-100 dark:border-slate-700 ml-1">
                        <Filter size={16} className="text-gray-400" />
                        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{t('filter_label')}</span>
                    </div>
                    {['all', 'year', 'month', 'week', 'today', 'custom'].map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${activeFilter === filter
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700 hover:text-gray-900 dark:hover:text-white'
                                }`}
                        >
                            {t(`filter_${filter}`)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Custom Date Range Picker (Conditional) */}
            {activeFilter === 'custom' && (
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 mb-6 flex flex-wrap items-center gap-4 animate-slide-up">
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">{t('from')}:</span>
                        <input
                            type="date"
                            className="bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                            value={customDateRange.start}
                            onChange={(e) => setCustomDateRange(prev => ({ ...prev, start: e.target.value }))}
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">{t('to')}:</span>
                        <input
                            type="date"
                            className="bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                            value={customDateRange.end}
                            onChange={(e) => setCustomDateRange(prev => ({ ...prev, end: e.target.value }))}
                        />
                    </div>
                </div>
            )}

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                {/* Total Records */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 relative overflow-hidden group hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                            <FileText size={24} />
                        </div>
                        {renderChangeIndicator(stats.count, stats.count * 0.9)}
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stats.count}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t('total_records')}</p>
                </div>

                {/* Total Sales */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 relative overflow-hidden group hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                            <TrendingUp size={24} />
                        </div>
                        {renderChangeIndicator(stats.total, stats.prevTotal)}
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                        {formatCurrency(stats.total)}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t('total_sales')}</p>
                </div>

                {/* Average Sales */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 relative overflow-hidden group hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl text-purple-600 dark:text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                            <DollarSign size={24} />
                        </div>
                        <span className="text-xs text-gray-400 bg-gray-100 dark:bg-slate-700 px-2 py-1 rounded-full">{t('per_record')}</span>
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                        {formatCurrency(stats.avg)}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t('average_sales')}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                {/* Comparison Section */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 lg:col-span-1">
                    <h3 className="font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
                        <TrendingUp size={18} className="text-blue-500" />
                        {t('sales_comparison')}
                    </h3>

                    <div className="space-y-6">
                        {/* Current Period */}
                        <div className="bg-gray-50 dark:bg-slate-700/30 p-4 rounded-xl">
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{t('current_period')}</p>
                            <div className="flex justify-between items-end">
                                <span className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(stats.total)}</span>
                                <span className="text-xs text-blue-600 bg-blue-100 dark:bg-blue-900/30 px-2 py-1 rounded">
                                    {t(activeFilter === 'all' ? 'filter_all' : `filter_${activeFilter}`)}
                                </span>
                            </div>
                        </div>

                        {/* Previous Period */}
                        <div className="bg-gray-50 dark:bg-slate-700/30 p-4 rounded-xl">
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{t('previous_period')}</p>
                            <div className="flex justify-between items-end">
                                <span className="text-2xl font-bold text-gray-400 dark:text-gray-500">{formatCurrency(stats.prevTotal)}</span>
                            </div>
                        </div>

                        {/* Difference */}
                        <div className={`p-4 rounded-xl border-2 ${stats.total >= stats.prevTotal ? 'border-green-100 bg-green-50 dark:bg-green-900/10 dark:border-green-800' : 'border-red-100 bg-red-50 dark:bg-red-900/10 dark:border-red-800'}`}>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{t('difference')}</p>
                            <div className="flex justify-between items-end">
                                <span className={`text-2xl font-bold ${stats.total >= stats.prevTotal ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                    {stats.total >= stats.prevTotal ? '+' : ''}{formatCurrency(stats.total - stats.prevTotal)}
                                </span>
                                {renderChangeIndicator(stats.total, stats.prevTotal)}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Daily Performance Chart */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 lg:col-span-2 flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
                            <Calendar size={18} className="text-blue-500" />
                            {t('daily_performance')}
                        </h3>
                        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md text-sm font-medium">
                            <Plus size={16} />
                            {t('add_new_sale')}
                        </button>
                    </div>

                    <div className="flex-1 min-h-[300px] md:min-h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={salesData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis
                                    dataKey="day"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748b', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748b', fontSize: 12 }}
                                    dx={-10}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#fff',
                                        borderRadius: '12px',
                                        border: 'none',
                                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="amount"
                                    stroke="#2563eb"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorAmount)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SalesPage;
