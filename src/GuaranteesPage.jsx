import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
    ShieldCheck,
    Plus,
    Search,
    Clock,
    AlertTriangle,
    CheckCircle,
    XCircle
} from 'lucide-react';
import { useSettings } from './SettingsContext';

const GuaranteesPage = () => {
    const { t, i18n } = useTranslation();
    const { formatCurrency } = useSettings();

    // Mock Data
    const guarantees = [
        { id: 1, item: "IPHONE 7", purchaseDate: "2023-01-15", expiryDate: "2024-01-15", status: "expired" },
        { id: 2, item: "Samsung Smart TV 55\"", purchaseDate: "2024-06-10", expiryDate: "2026-06-10", status: "active" },
        { id: 3, item: "HP LaserJet Printer", purchaseDate: "2023-12-01", expiryDate: "2024-12-01", status: "expiring" },
        { id: 4, item: "Coffee Machine Pro", purchaseDate: "2024-01-20", expiryDate: "2025-01-20", status: "active" },
        { id: 5, item: "Office A/C Unit", purchaseDate: "2022-05-01", expiryDate: "2027-05-01", status: "active" },
    ];

    const stats = useMemo(() => {
        return {
            total: guarantees.length,
            active: guarantees.filter(g => g.status === 'active').length,
            expiring: guarantees.filter(g => g.status === 'expiring').length,
            expired: guarantees.filter(g => g.status === 'expired').length,
        };
    }, [guarantees]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
            case 'expiring': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
            case 'expired': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'active': return <CheckCircle size={14} />;
            case 'expiring': return <AlertTriangle size={14} />;
            case 'expired': return <XCircle size={14} />;
            default: return null;
        }
    };

    return (
        <div className="flex-1 bg-gray-50 dark:bg-slate-900 p-4 md:p-8 overflow-y-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 animate-fade-in">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
                        <div className="bg-blue-600 p-2 rounded-lg text-white">
                            <ShieldCheck size={24} />
                        </div>
                        {t('guarantees_report')}
                    </h1>
                </div>
            </div>

            {/* Stats Cards - Colored Boxes */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 animate-slide-up">
                <div className="bg-blue-500 text-white p-4 rounded-xl shadow-sm text-center">
                    <p className="text-xs opacity-90 mb-1">{t('total_guarantees')}</p>
                    <h3 className="text-3xl font-bold">{stats.total}</h3>
                </div>
                <div className="bg-amber-500 text-white p-4 rounded-xl shadow-sm text-center">
                    <p className="text-xs opacity-90 mb-1">{t('expiring_soon')}</p>
                    <h3 className="text-3xl font-bold">{stats.expiring}</h3>
                </div>
                <div className="bg-emerald-500 text-white p-4 rounded-xl shadow-sm text-center">
                    <p className="text-xs opacity-90 mb-1">{t('active_guarantees')}</p>
                    <h3 className="text-3xl font-bold">{stats.active}</h3>
                </div>
                <div className="bg-red-500 text-white p-4 rounded-xl shadow-sm text-center">
                    <p className="text-xs opacity-90 mb-1">{t('expired')}</p>
                    <h3 className="text-3xl font-bold">{stats.expired}</h3>
                </div>
            </div>

            {/* Thin Blue Bar - Add New Guarantee */}
            <button className="w-full bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 py-2 rounded-lg mb-6 flex items-center justify-center gap-2 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors text-sm font-medium animate-slide-up">
                <Plus size={16} />
                {t('add_new_guarantee')}
            </button>

            {/* Guarantees List */}
            <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                {guarantees.map((item) => {
                    const diffTime = new Date(item.expiryDate) - new Date();
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                    const isExpired = diffDays < 0;

                    let statusColorInfo = { text: 'text-gray-600', bg: 'bg-gray-100', border: 'border-gray-200' };
                    if (item.status === 'active') statusColorInfo = { text: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100', labelBg: 'bg-emerald-500' };
                    if (item.status === 'expiring') statusColorInfo = { text: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100', labelBg: 'bg-amber-500' };
                    if (item.status === 'expired') statusColorInfo = { text: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100', labelBg: 'bg-red-500' };

                    return (
                        <div key={item.id} className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative overflow-hidden group">

                            <div className="flex-1">
                                <h3 className="font-bold text-gray-800 dark:text-white mb-2">{item.item}</h3>
                                <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                                    <div className="flex items-center gap-1">
                                        <Clock size={14} />
                                        <span>{t('purchase_date')}: {item.purchaseDate}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <ShieldCheck size={14} />
                                        <span>{t('expiration_date')}: {item.expiryDate}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="w-full md:w-auto flex items-center justify-between md:justify-end gap-6">
                                <div className="text-center">
                                    <p className="text-xs text-gray-400 mb-1">{t('days_remaining')}</p>
                                    <span className={`font-bold text-lg ${isExpired ? 'text-red-500' : 'text-gray-700 dark:text-gray-300'}`}>
                                        {Math.abs(diffDays)} {t('days')}
                                    </span>
                                </div>

                                {/* Status Badge */}
                                <div className={`${statusColorInfo.bg} dark:bg-opacity-10 px-4 py-1.5 rounded-lg border ${statusColorInfo.border} dark:border-opacity-10`}>
                                    <span className={`font-bold text-sm ${statusColorInfo.text}`}>
                                        {t(`status_${item.status}`)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default GuaranteesPage;
