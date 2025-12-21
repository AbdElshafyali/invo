import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    LayoutDashboard,
    FileText,
    Package,
    Tag,
    AlertCircle,
    CheckCircle2,
    XCircle,
    HelpCircle,
    DollarSign,
    ShoppingCart,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';

const CorrectionsLayout = ({
    children,
    activeSubTab,
    setActiveSubTab,
    headerStats = [],
    counts = {},
    filterProps = null // New prop for filter configuration
}) => {
    const { t, i18n } = useTranslation();
    // بنعمل حالة عشان نعرف القايمة مقفولة ولا مفتوحة، ونخليها مفتوحة ف الأول
    const [isCollapsed, setIsCollapsed] = useState(false);

    const menuItems = [
        { id: 'products', label: t('products'), icon: Package },
        { id: 'unlinked', label: t('unlinked'), icon: XCircle },
        { id: 'items', label: t('items'), icon: Tag },
        { id: 'invoices', label: t('invoices'), icon: FileText },
    ];

    const renderIcon = (iconName, size = 24) => {
        switch (iconName) {
            case 'LayoutDashboard': return <LayoutDashboard size={size} />;
            case 'FileText': return <FileText size={size} />;
            case 'Package': return <Package size={size} />;
            case 'Tag': return <Tag size={size} />;
            case 'AlertCircle': return <AlertCircle size={size} />;
            case 'CheckCircle2': return <CheckCircle2 size={size} />;
            case 'XCircle': return <XCircle size={size} />;
            case 'HelpCircle': return <HelpCircle size={size} />;
            case 'DollarSign': return <DollarSign size={size} />;
            case 'ShoppingCart': return <ShoppingCart size={size} />;
            default: return <LayoutDashboard size={size} />;
        }
    };

    return (
        <div className="flex flex-col h-full bg-gray-50 dark:bg-slate-900">
            {/* Persistent Header Stats */}
            <div className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 p-6 shadow-sm">
                <div className="max-w-7xl mx-auto">
                    {/* Optional Filter Bar */}
                    {filterProps && (
                        <div className="flex justify-center mb-6">
                            <div className="bg-gray-100 dark:bg-slate-700/50 p-1 rounded-lg inline-flex items-center">
                                {['all', 'today', 'week', 'month', 'year', 'custom'].map((filter) => (
                                    <button
                                        key={filter}
                                        onClick={() => filterProps.onFilterChange(filter)}
                                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${filterProps.activeFilter === filter
                                            ? 'bg-white dark:bg-slate-600 text-blue-600 dark:text-blue-300 shadow-sm'
                                            : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                                            }`}
                                    >
                                        {t(`filter_${filter}`)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className={`grid grid-cols-1 md:grid-cols-${headerStats.length > 3 ? '4' : '3'} gap-6`}>
                        {headerStats.map((stat, index) => (
                            <div key={index} className={`bg-${stat.color || 'blue'}-50 dark:bg-${stat.color || 'blue'}-900/20 p-4 rounded-xl border border-${stat.color || 'blue'}-100 dark:border-${stat.color || 'blue'}-800 flex items-center justify-between transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}>
                                <div>
                                    <p className={`text-sm text-${stat.color || 'blue'}-600 dark:text-${stat.color || 'blue'}-400 font-medium mb-1`}>{t(stat.label)}</p>
                                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{stat.value}</h3>
                                </div>
                                <div className={`p-3 bg-${stat.color || 'blue'}-100 dark:bg-${stat.color || 'blue'}-800 rounded-lg text-${stat.color || 'blue'}-600 dark:text-${stat.color || 'blue'}-300 shadow-sm`}>
                                    {renderIcon(stat.icon)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex flex-1 overflow-hidden relative">
                {/* Sub-Sidebar */}
                <div className={`${isCollapsed ? 'w-20' : 'w-64'} bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 flex flex-col transition-all duration-300 relative`}>

                    {/* زرار القفل والفتح المتين */}
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className={`absolute top-4 ${i18n.language === 'ar' ? '-left-3' : '-right-3'} w-6 h-6 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-full flex items-center justify-center text-gray-500 hover:text-blue-600 shadow-sm z-10 transition-colors`}
                    >
                        {/* بنعكس الايقونة حسب اللغة عشان العربي من اليمين للشمال */}
                        {isCollapsed
                            ? (i18n.language === 'ar' ? <ChevronLeft size={14} /> : <ChevronRight size={14} />)
                            : (i18n.language === 'ar' ? <ChevronRight size={14} /> : <ChevronLeft size={14} />)
                        }
                    </button>

                    <div className="p-4">
                        <h2 className={`text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2 transition-opacity duration-300 ${isCollapsed ? 'opacity-0' : 'opacity-100'}`}>
                            {t('corrections_menu')}
                        </h2>
                        <nav className="space-y-1">
                            {menuItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = activeSubTab === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        onClick={() => setActiveSubTab(item.id)}
                                        className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${isActive
                                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700/50'
                                            }`}
                                        title={isCollapsed ? item.label : ''}
                                    >
                                        <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
                                            <Icon size={isCollapsed ? 20 : 18} />
                                            {/* بنخفي النص لو القايمة مقفولة */}
                                            {!isCollapsed && <span>{item.label}</span>}
                                        </div>
                                        {/* العداد كمان بنخفيه لو القايمة مقفولة عشان الزحمة */}
                                        {!isCollapsed && counts[item.id] !== undefined && (
                                            <span className={`text-xs px-2 py-0.5 rounded-full ${isActive ? 'bg-blue-100 text-blue-700 dark:bg-blue-800 dark:text-blue-200' : 'bg-gray-100 text-gray-600 dark:bg-slate-700 dark:text-gray-400'}`}>
                                                {counts[item.id]}
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </nav>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-auto bg-gray-50 dark:bg-slate-900">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default CorrectionsLayout;
