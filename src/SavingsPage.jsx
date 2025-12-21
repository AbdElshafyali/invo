import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    PiggyBank,
    AlertCircle,
    TrendingDown,
    ArrowRight,
    Search,
    Info,
    CheckCircle2,
    XCircle
} from 'lucide-react';
import { useSettings } from './SettingsContext';

const SavingsPage = () => {
    const { t, i18n } = useTranslation();
    const { formatCurrency } = useSettings();
    const [showTooltip, setShowTooltip] = useState(false);

    // Mock Data for Comparison
    const savingsOpportunities = [
        {
            id: 1,
            productName: "Frozen Meat (Premium)",
            image: "🥩",
            lowestPrice: { supplier: "Al-Amal Trading", price: 450, unit: "kg" },
            highestPrice: { supplier: "Golden Foods", price: 550, unit: "kg" },
            monthlyConsumption: 100,
            unitSavings: 100
        },
        {
            id: 2,
            productName: "Cooking Oil (5L)",
            image: "🌻",
            lowestPrice: { supplier: "Smart Solutions", price: 120, unit: "bottle" },
            highestPrice: { supplier: "TechnoSoft Supplies", price: 145, unit: "bottle" },
            monthlyConsumption: 50,
            unitSavings: 25
        },
        {
            id: 3,
            productName: "Detergent (10kg)",
            image: "🧼",
            lowestPrice: { supplier: "Build Pro", price: 85, unit: "bag" },
            highestPrice: { supplier: "Clean Co", price: 110, unit: "bag" },
            monthlyConsumption: 20,
            unitSavings: 25
        },
        {
            id: 4,
            productName: "Tahini (5kg)",
            image: "🥣",
            lowestPrice: { supplier: "Golden Foods", price: 180, unit: "bucket" },
            highestPrice: { supplier: "Al-Amal Trading", price: 210, unit: "bucket" },
            monthlyConsumption: 15,
            unitSavings: 30
        }
    ];

    return (
        <div className="flex-1 bg-gray-50 dark:bg-slate-900 p-4 md:p-8 overflow-y-auto">
            {/* Header */}
            <div className="mb-8 animate-fade-in">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
                    <div className="bg-emerald-600 p-2 rounded-lg text-white">
                        <PiggyBank size={24} />
                    </div>
                    {t('savings_opportunities')}
                </h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 ml-1">{t('savings_subtitle')}</p>
            </div>

            {/* Explanation Alert */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30 rounded-2xl p-4 mb-8 relative group animate-slide-up">
                <div className="flex items-start gap-3">
                    <AlertCircle className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" size={20} />
                    <div>
                        <h3 className="font-bold text-blue-800 dark:text-blue-300 text-sm mb-1">{t('how_we_calculate_savings')}</h3>
                        <p className="text-sm text-blue-600 dark:text-blue-400 leading-relaxed">
                            {t('savings_tooltip_content')}
                        </p>
                    </div>
                </div>
            </div>

            {/* Savings Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                {savingsOpportunities.map((item) => {
                    const monthlySavings = item.unitSavings * item.monthlyConsumption;
                    const savingsPercent = Math.round(((item.highestPrice.price - item.lowestPrice.price) / item.highestPrice.price) * 100);

                    return (
                        <div key={item.id} className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-6 flex flex-col gap-6 relative overflow-hidden group hover:shadow-lg transition-all duration-300">

                            {/* Savings Badge */}
                            <div className={`absolute top-0 ${i18n.language === 'ar' ? 'left-0 rounded-br-2xl' : 'right-0 rounded-bl-2xl'} bg-emerald-500 text-white px-4 py-1.5 font-bold text-sm shadow-sm`}>
                                {savingsPercent}% {t('savings_percentage')}
                            </div>

                            {/* Product Info */}
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-gray-100 dark:bg-slate-700 rounded-xl flex items-center justify-center text-3xl shadow-inner">
                                    {item.image}
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800 dark:text-white">{item.productName}</h3>
                                    <p className="text-sm text-gray-400">{item.monthlyConsumption} {item.lowestPrice.unit} / month</p>
                                </div>
                            </div>

                            {/* Comparison Block */}
                            <div className="grid grid-cols-2 gap-4">
                                {/* Lowest Price */}
                                <div className="bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30 rounded-xl p-4 flex flex-col items-center text-center">
                                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1">{t('lowest_price')}</span>
                                    <h4 className="text-xl font-bold text-emerald-700 dark:text-emerald-300 mb-1">{formatCurrency(item.lowestPrice.price)}</h4>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate w-full">{item.lowestPrice.supplier}</p>
                                </div>

                                {/* Highest Price */}
                                <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-xl p-4 flex flex-col items-center text-center">
                                    <span className="text-xs font-semibold text-red-600 dark:text-red-400 uppercase tracking-wider mb-1">{t('highest_price')}</span>
                                    <h4 className="text-xl font-bold text-red-700 dark:text-red-300 mb-1">{formatCurrency(item.highestPrice.price)}</h4>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate w-full">{item.highestPrice.supplier}</p>
                                </div>
                            </div>

                            {/* Savings Stats */}
                            <div className="flex items-center justify-between border-t border-gray-100 dark:border-slate-700 pt-4">
                                <div>
                                    <p className="text-xs text-gray-400 mb-1">{t('unit_savings')}</p>
                                    <p className="font-semibold text-gray-700 dark:text-gray-300">{formatCurrency(item.unitSavings)}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-gray-400 mb-1">{t('monthly_savings')}</p>
                                    <p className="font-bold text-xl text-emerald-600 dark:text-emerald-400">{formatCurrency(monthlySavings)}</p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default SavingsPage;
