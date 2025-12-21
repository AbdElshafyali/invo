import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Users,
    Search,
    Plus,
    ShoppingBag,
    DollarSign,
    FileText,
    Building2,
    Phone,
    Mail
} from 'lucide-react';
import { useSettings } from './SettingsContext';

const SuppliersPage = () => {
    const { t, i18n } = useTranslation();
    const { formatCurrency } = useSettings();
    const [searchQuery, setSearchQuery] = useState('');

    // Mock Data
    const suppliers = useMemo(() => [
        { id: 1, name: "Al-Amal Trading", logo: null, totalPurchases: 150000, invoiceCount: 25, phone: "01012345678", email: "info@alamal.com", since: "2023" },
        { id: 2, name: "TechnoSoft Supplies", logo: null, totalPurchases: 89000, invoiceCount: 14, phone: "01123456789", email: "sales@technosoft.com", since: "2024" },
        { id: 3, name: "Golden Foods", logo: null, totalPurchases: 230000, invoiceCount: 42, phone: "01234567890", email: "orders@goldenfoods.com", since: "2022" },
        { id: 4, name: "Build Pro", logo: null, totalPurchases: 45000, invoiceCount: 8, phone: "01545678901", email: "contact@buildpro.eg", since: "2024" },
        { id: 5, name: "Smart Solutions", logo: null, totalPurchases: 12000, invoiceCount: 3, phone: "01098765432", email: "support@smartsol.com", since: "2025" },
    ], []);

    // Filter Logic
    const filteredSuppliers = useMemo(() => {
        return suppliers.filter(s =>
            s.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [suppliers, searchQuery]);

    // Stats Calculation
    const stats = useMemo(() => {
        const totalSuppliers = suppliers.length;
        const totalPurchases = suppliers.reduce((acc, s) => acc + s.totalPurchases, 0);
        const averagePurchase = totalSuppliers > 0 ? totalPurchases / totalSuppliers : 0;

        return { totalSuppliers, totalPurchases, averagePurchase };
    }, [suppliers]);

    const getInitials = (name) => {
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <div className="flex-1 bg-gray-50 dark:bg-slate-900 p-4 md:p-8 overflow-y-auto">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 animate-fade-in">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-3 mb-2">
                        <div className="bg-blue-600 p-2 rounded-lg text-white">
                            <Users size={24} />
                        </div>
                        {t('suppliers')}
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm ml-1">{t('suppliers_page_subtitle')}</p>
                </div>

                <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-all shadow-sm hover:shadow-md font-medium group">
                    <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
                    {t('add_new_supplier')}
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                {/* Total Suppliers */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex items-center gap-4 group hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                        <Building2 size={28} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('total_suppliers')}</p>
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalSuppliers}</h3>
                    </div>
                </div>

                {/* Total Purchases */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex items-center gap-4 group hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                        <ShoppingBag size={28} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('total_purchases')}</p>
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{formatCurrency(stats.totalPurchases)}</h3>
                    </div>
                </div>

                {/* Average Purchase */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex items-center gap-4 group hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                        <DollarSign size={28} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('average_purchase')}</p>
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{formatCurrency(stats.averagePurchase)}</h3>
                    </div>
                </div>
            </div>

            {/* Search Bar */}
            <div className="mb-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="relative w-full md:max-w-md group">
                    <Search className={`absolute ${i18n.language === 'ar' ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors`} size={20} />
                    <input
                        type="text"
                        placeholder={t('search_suppliers_placeholder')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={`w-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl py-3 ${i18n.language === 'ar' ? 'pr-10 pl-4' : 'pl-10 pr-4'} text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-sm group-hover:shadow-md`}
                    />
                </div>
            </div>

            {/* Suppliers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                {filteredSuppliers.map((supplier) => (
                    <div key={supplier.id} className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-6 flex flex-col items-center text-center transition-all duration-300 hover:scale-[1.02] hover:shadow-xl group relative overflow-hidden">

                        {/* Top Decoration */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />

                        {/* Logo/Avatar */}
                        <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-slate-700 flex items-center justify-center mb-4 text-xl font-bold text-gray-600 dark:text-gray-300 border-4 border-white dark:border-slate-800 shadow-sm group-hover:border-blue-50 dark:group-hover:border-blue-900/30 transition-colors">
                            {supplier.logo ? (
                                <img src={supplier.logo} alt={supplier.name} className="w-full h-full object-cover rounded-full" />
                            ) : (
                                <span>{getInitials(supplier.name)}</span>
                            )}
                        </div>

                        {/* Name & Since */}
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {supplier.name}
                        </h3>
                        <p className="text-xs text-gray-400 mb-6">{t('supplier_since')} {supplier.since}</p>

                        {/* Metrics Container */}
                        <div className="w-full grid grid-cols-2 gap-4 border-t border-gray-100 dark:border-slate-700 pt-4">
                            <div className="text-center p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{t('total_purchases')}</p>
                                <p className="font-bold text-blue-600 dark:text-blue-400 text-sm whitespace-nowrap">{formatCurrency(supplier.totalPurchases)}</p>
                            </div>
                            <div className="text-center p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{t('supplier_invoices_count')}</p>
                                <p className="font-bold text-gray-800 dark:text-white text-lg">{supplier.invoiceCount}</p>
                            </div>
                        </div>

                        {/* Hover Action (Optional) */}
                        <button className="mt-4 w-full py-2 rounded-lg bg-gray-50 dark:bg-slate-700 text-gray-600 dark:text-gray-300 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20 dark:hover:text-blue-400">
                            {t('view_details')}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SuppliersPage;
