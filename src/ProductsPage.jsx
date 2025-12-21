import React, { useState, useMemo, useRef } from 'react';
import { Package, Trash2, Filter, PackagePlus, Edit, Upload, Download, Settings, ChevronDown } from 'lucide-react';
import AddProductModal from './components/AddProductModal';
import ConfirmDeleteModal from './components/ConfirmDeleteModal';
import * as XLSX from 'xlsx';
import { useNotification } from './components/NotificationContext';
import { useTranslation } from 'react-i18next';
import { useSettings } from './SettingsContext';

const ProductsPage = ({ products, setProducts }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [filters, setFilters] = useState({ searchTerm: '', category: 'All' });
  const { showNotification } = useNotification();
  const { t } = useTranslation();
  const { formatCurrency } = useSettings();
  const fileInputRef = useRef(null);

  const handleAddProduct = (productData) => {
    setProducts(prev => [...prev, productData]);
  };

  const handleDeleteRequest = (id) => {
    setProductToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    setProducts(prev => prev.filter(p => p.id !== productToDelete));
    setProductToDelete(null);
    setIsDeleteModalOpen(false);
    showNotification(t('product_deleted_successfully'), 'success');
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const categories = useMemo(() =>
    [t('all_categories'), ...new Set(products.map(p => p.category).filter(Boolean))]
    , [products, t]);

  const filteredProducts = useMemo(() =>
    products.filter(p => {
      const { searchTerm, category } = filters;
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = !searchTerm ||
        p.name.toLowerCase().includes(searchLower) ||
        p.sku.toLowerCase().includes(searchLower);
      const matchesCategory = category === t('all_categories') || p.category === category;
      return matchesSearch && matchesCategory;
    }),
    [products, filters, t]);

  const handleDownloadTemplate = () => {
    const ws_data = [["name", "sku", "category", "price", "stock", "imageUrl"]];
    const ws = XLSX.utils.aoa_to_sheet(ws_data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Products Template");
    XLSX.writeFile(wb, "products_template.xlsx");
  };

  const handleImportClick = () => {
    fileInputRef.current.click();
  };

  const handleImportProducts = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json(worksheet);

        const imported = json.map(row => ({
          id: Date.now() + Math.random(),
          name: row.name || t('untitled_product'),
          sku: row.sku ? String(row.sku) : `SKU-${Date.now()}`,
          category: row.category || t('uncategorized'),
          price: parseFloat(row.price) || 0,
          stock: parseInt(row.stock, 10) || 0,
          imageUrl: row.imageUrl || '',
        })).filter(p => p.name && p.sku);

        if (imported.length > 0) {
          setProducts(prev => [...prev, ...imported]);
          showNotification(t('products_imported_successfully', { count: imported.length }), 'success');
        } else {
          showNotification(t('no_valid_products_found'), 'warning');
        }
      };
      reader.onerror = () => {
        showNotification(t('error_reading_file'), 'error');
      };
      reader.readAsArrayBuffer(file);
    } else {
      showNotification(t('please_select_file_to_import'), 'warning');
    }
  };

  return (
    <div className="flex-1 bg-gray-50 dark:bg-slate-900 p-4 md:p-8 overflow-y-auto">
      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddProduct={handleAddProduct}
      />
      <ConfirmDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title={t('confirm_delete_product')}
        message={t('confirm_delete_product_message')}
      />

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImportProducts}
        accept=".xlsx, .xls"
        style={{ display: 'none' }}
      />

      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
            <Package className="text-blue-500" />
            {t('products_management')}
            <span className="text-sm font-normal text-gray-500 bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded-full">
              {filteredProducts.length}
            </span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{t('products_management_subtitle')}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={handleDownloadTemplate} className="bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-slate-700 px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 flex items-center gap-2 transition-colors text-sm">
            <Download size={16} /> {t('import_template')}
          </button>
          <button onClick={handleImportClick} className="bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-slate-700 px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 flex items-center gap-2 transition-colors text-sm">
            <Upload size={16} /> {t('import_excel')}
          </button>
          <button onClick={() => setIsAddModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2 transition-colors text-sm shadow-sm hover:shadow-md">
            <PackagePlus size={18} /> {t('add_product')}
          </button>
        </div>
      </header>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Filter size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              name="searchTerm"
              placeholder={t('search_by_name_or_sku')}
              value={filters.searchTerm}
              onChange={handleFilterChange}
              className="w-full p-2.5 pr-10 border border-gray-200 dark:border-slate-600 rounded-lg bg-gray-50 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          <div className="w-full md:w-64">
            <select
              name="category"
              value={filters.category}
              onChange={handleFilterChange}
              className="w-full p-2.5 border border-gray-200 dark:border-slate-600 rounded-lg bg-gray-50 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-slide-up">
        {filteredProducts.map(p => (
          <div key={p.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group flex flex-col">

            {/* Card Header & Title */}
            <div className="p-4 border-b border-gray-100 dark:border-slate-700">
              <div className="flex justify-between items-start gap-3 mb-2">
                <h3 className="font-bold text-lg text-gray-800 dark:text-white line-clamp-1" title={p.name}>
                  {p.name}
                </h3>
                <div className="relative">
                  <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700">
                    <ChevronDown size={16} />
                  </button>
                  {/* Dropdown menu could go here */}
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="font-medium">{t('basic_unit')}:</span>
                <span className="bg-gray-100 dark:bg-slate-700 px-2 py-0.5 rounded text-xs">
                  {p.unit || t('piece', 'قطعة')}
                </span>
                <span className="text-xs text-gray-400">
                  1 : 1
                </span>
              </div>
            </div>

            {/* Card Body - Statistics */}
            <div className="p-4 grid grid-cols-2 gap-y-4 gap-x-2 flex-1">
              <div>
                <p className="text-xs text-gray-400 mb-1">{t('average_price')}</p>
                <p className="font-semibold text-gray-700 dark:text-gray-200">
                  {formatCurrency(p.price)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">{t('last_price')}</p>
                <p className="font-semibold text-gray-700 dark:text-gray-200">
                  {formatCurrency(p.price)}
                </p>
              </div>
              <div className="col-span-2 mt-2 pt-3 border-t border-gray-50 dark:border-slate-700/50">
                <p className="text-xs text-gray-400 mb-1">{t('stock')}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-lg font-bold ${p.stock <= 0 ? 'text-red-500' : 'text-gray-800 dark:text-white'}`}>
                    {p.stock}
                  </span>
                  {p.stock <= 5 && p.stock > 0 && (
                    <span className="text-xs text-amber-500 flex items-center gap-1 bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded">
                      Low Stock
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Card Footer - Actions */}
            <div className="p-3 bg-gray-50 dark:bg-slate-700/30 border-t border-gray-100 dark:border-slate-700 flex gap-2">
              <button
                className="flex-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
                onClick={() => showNotification(t('edit_not_implemented'), 'info')}
              >
                <Settings size={16} />
                {t('manage_units')}
              </button>
              <button
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                onClick={() => showNotification(t('edit_not_implemented'), 'info')}
              >
                <Edit size={16} />
                {t('edit')}
              </button>
            </div>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <div className="col-span-full py-16 text-center text-gray-500">
            <Package size={64} className="mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-semibold mb-2">{t('no_products')}</h3>
            <p>{t('no_products_subtitle')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;