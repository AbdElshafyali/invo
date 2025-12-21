import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Package,
    Search,
    Filter,
    ArrowUpDown,
    DollarSign,
    BarChart3,
    Tags,
    Box,
    Layers
} from 'lucide-react';
import { useSettings } from './SettingsContext';

const ProductsManagementPage = ({ products = [], setProducts }) => {
    const { t, i18n } = useTranslation();
    const { formatCurrency } = useSettings();
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('value_desc');

    // Filter and Sort Logic
    const filteredAndSortedProducts = useMemo(() => {
        let result = [...products];

        // 1. Filter by Search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(query) ||
                (p.sku && p.sku.toLowerCase().includes(query)) ||
                (p.category && p.category.toLowerCase().includes(query))
            );
        }

        // 2. Sort
        result.sort((a, b) => {
            const valueA = (a.price || 0) * (a.stock || 0);
            const valueB = (b.price || 0) * (b.stock || 0);

            switch (sortBy) {
                case 'value_desc': return valueB - valueA;
                case 'value_asc': return valueA - valueB;
                case 'qty_desc': return (b.stock || 0) - (a.stock || 0);
                case 'qty_asc': return (a.stock || 0) - (b.stock || 0);
                case 'price_desc': return (b.price || 0) - (a.price || 0);
                case 'price_asc': return (a.price || 0) - (b.price || 0);
                default: return 0;
            }
        });

        return result;
    }, [products, searchQuery, sortBy]);

    // Stats Calculation
    const stats = useMemo(() => {
        const totalProducts = products.length;
        const totalValue = products.reduce((acc, p) => acc + ((p.price || 0) * (p.stock || 0)), 0);
        const averagePrice = totalProducts > 0 ? products.reduce((acc, p) => acc + (p.price || 0), 0) / totalProducts : 0;

        return { totalProducts, totalValue, averagePrice };
    }, [products]);

    return (
        <div className="flex-1 bg-gray-50 dark:bg-slate-900 p-4 md:p-8 overflow-y-auto">
            {/* Page Header */}
            <div className="mb-8 animate-fade-in">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-3 mb-2">
                    <div className="bg-blue-600 p-2 rounded-lg text-white">
                        <Package size={24} />
                    </div>
                    {t('products_management')}
                </h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm ml-1">{t('products_management_subtitle')}</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                {/* Total Products */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex items-center gap-4 group hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                        <Box size={28} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('number_of_products')}</p>
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalProducts}</h3>
                    </div>
                </div>

                {/* Total Value */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex items-center gap-4 group hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                        <DollarSign size={28} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('total_stock_value')}</p>
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{formatCurrency(stats.totalValue)}</h3>
                    </div>
                </div>

                {/* Average Price */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex items-center gap-4 group hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                        <Tags size={28} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('average_price')}</p>
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{formatCurrency(stats.averagePrice)}</h3>
                    </div>
                </div>
            </div>

            {/* Filter & Sort Bar */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                {/* Search */}
                <div className="relative w-full md:w-96 group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder={t('search_products_placeholder')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={`w-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl py-3 pl-10 pr-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-sm group-hover:shadow-md ${i18n.language === 'ar' ? 'pr-10 pl-4' : ''}`}
                    />
                    {/* Fixed Icon Position for RTL */}
                    {i18n.language === 'ar' && (
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors" size={20} />
                    )}
                </div>

                {/* Sort Dropdown */}
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-2.5 flex items-center gap-3 shadow-sm min-w-[200px]">
                        <ArrowUpDown size={18} className="text-gray-400" />
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="bg-transparent border-none outline-none text-gray-700 dark:text-gray-200 text-sm font-medium w-full cursor-pointer appearance-none"
                        >
                            <option value="value_desc">{t('sort_value_high')}</option>
                            <option value="value_asc">{t('sort_value_low')}</option>
                            <option value="qty_desc">{t('sort_qty_high')}</option>
                            <option value="qty_asc">{t('sort_qty_low')}</option>
                            <option value="price_desc">{t('sort_price_high')}</option>
                            <option value="price_asc">{t('sort_price_low')}</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                {filteredAndSortedProducts.length > 0 ? (
                    filteredAndSortedProducts.map((product) => (
                        <div key={product.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-4 transition-all duration-300 hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-800 group relative overflow-hidden">
                            <div className="flex flex-col md:flex-row items-center gap-6">
                                {/* Product Image */}
                                <div className="shrink-0 relative">
                                    <div className="w-24 h-24 rounded-lg bg-gray-100 dark:bg-slate-700 flex items-center justify-center overflow-hidden border border-gray-100 dark:border-slate-600 group-hover:border-blue-100 dark:group-hover:border-blue-900 transition-colors">
                                        {product.image ? (
                                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <Package size={32} className="text-gray-300 dark:text-slate-500" />
                                        )}
                                    </div>
                                </div>

                                {/* Main Info */}
                                <div className="flex-1 text-center md:text-start w-full">
                                    <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                        {product.name || t('untitled_product')}
                                    </h3>
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-gray-300">
                                        {product.unit || t('piece', { defaultValue: 'Piece' })}
                                    </span>
                                    {product.sku && (
                                        <p className="text-xs text-gray-400 mt-2 font-mono">SKU: {product.sku}</p>
                                    )}
                                </div>

                                {/* Data Screens (3 Blocks) */}
                                <div className="grid grid-cols-3 gap-2 w-full md:w-auto md:flex md:gap-4 mt-4 md:mt-0">
                                    {/* Last Price */}
                                    <div className="bg-gray-50 dark:bg-slate-700/50 p-2 md:p-3 rounded-xl border border-gray-100 dark:border-slate-600 md:min-w-[100px] text-center group-hover:bg-blue-50 dark:group-hover:bg-blue-900/10 transition-colors">
                                        <p className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400 mb-1 whitespace-nowrap">{t('last_price')}</p>
                                        <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base">{formatCurrency(product.price || 0)}</p>
                                    </div>

                                    {/* Quantity */}
                                    <div className="bg-gray-50 dark:bg-slate-700/50 p-2 md:p-3 rounded-xl border border-gray-100 dark:border-slate-600 md:min-w-[100px] text-center group-hover:bg-blue-50 dark:group-hover:bg-blue-900/10 transition-colors">
                                        <p className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400 mb-1 whitespace-nowrap">{t('stock')}</p>
                                        <p className="font-bold text-gray-900 dark:text-white text-sm md:text-lg leading-tight">{product.stock || 0}</p>
                                        <p className="text-[9px] md:text-[10px] text-gray-400 truncate px-1">{product.unit || t('piece', { defaultValue: 'Piece' })}</p>
                                    </div>

                                    {/* Total Value */}
                                    <div className="bg-blue-50 dark:bg-slate-700/50 p-2 md:p-3 rounded-xl border border-blue-100 dark:border-slate-600 md:min-w-[120px] text-center group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors">
                                        <p className="text-[10px] md:text-xs text-blue-600 dark:text-blue-300 mb-1 whitespace-nowrap">{t('value')}</p>
                                        <p className="font-bold text-blue-700 dark:text-blue-200 text-sm md:text-base">{formatCurrency((product.price || 0) * (product.stock || 0))}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-12 text-center border border-dashed border-gray-300 dark:border-slate-600">
                        <div className="w-16 h-16 bg-gray-50 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Package size={32} className="text-gray-400" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">{t('no_products')}</h3>
                        <p className="text-gray-500 dark:text-gray-400">{t('no_products_subtitle')}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductsManagementPage;
