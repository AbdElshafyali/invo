import React, { useState, useMemo } from 'react';
import { Package, CheckCircle, XCircle, Edit, Trash2, Search, History, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNotification } from './components/NotificationContext';
import { useSettings } from './SettingsContext';

const InvoiceMatchingPage = ({ products, invoices, setInvoices, currentUser }) => {
  // صفحة مطابقة الفواتير دي بتستقبل بيانات المنتجات والفواتير (كمجموعة كاملة) واليوزر الحالي كـ props.
  // في التطبيق الحقيقي، المنتجات كلها هتتجاب من الباك إند (PostgreSQL) متفلترة بالـ tenant_id.
  // وقائمة الفواتير اللي محتاجة مراجعة (`invoicesToReview`) برضه هتتجاب من الباك إند
  // عن طريق API call خاص بيها، وهتكون متفلترة بالـ tenant_id وحالة الفاتورة (مثلاً: `needs_review`).
  const { t } = useTranslation();
  const { showNotification } = useNotification();
  const { formatCurrency } = useSettings();

  // الفواتير اللي محتاجة مراجعة: المفروض بتيجي من API call للباك إند.
  // الباك إند هو اللي بيحدد الفواتير دي بناءً على إنها لسه محتاجة مراجعة أو درجة الثقة في استخراج الـ AI كانت قليلة.
  // والبيانات دي بتكون متفلترة بالـ tenant_id بتاع اليوزر.
  const [invoicesToReview, setInvoicesToReview] = useState([]);

  const [selectedInvoice, setSelectedInvoice] = useState(null);


  // Search/Filter for invoices to review
  const [searchTerm, setSearchTerm] = useState('');
  const filteredInvoicesToReview = useMemo(() => {
    return invoicesToReview.filter(invoice =>
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.vendor.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [invoicesToReview, searchTerm]);

  // التعامل مع تعديل خاصية لعنصر في الفاتورة
  const handleItemChange = (invoiceId, itemId, field, value) => {
    // هنا المفروض بنبعت API call للباك إند (مثلاً: PUT /api/invoices/{invoiceId}/items/{itemId})
    // عشان نحدّث الخاصية (field) بالقيمة (value) الجديدة في قاعدة بيانات الـ PostgreSQL.
    // الباك إند هيتأكد إن الفاتورة والعنصر تابعين للـ tenant_id بتاع اليوزر.
    setInvoicesToReview(prev =>
      prev.map(invoice =>
        invoice.id === invoiceId
          ? {
            ...invoice,
            extractedItems: invoice.extractedItems.map(item =>
              item.id === itemId ? { ...item, [field]: value } : item
            ),
          }
          : invoice
      )
    );
  };

  // التعامل مع ربط عنصر بمنتج موجود
  const handleMatchProduct = (invoiceId, itemId, productId) => {
    const matchedProduct = products.find(p => p.id === productId);
    // هنا المفروض بنبعت API call للباك إند (مثلاً: POST /api/invoices/{invoiceId}/items/{itemId}/match)
    // عشان نربط العنصر ده بالمنتج اللي اليوزر اختاره في قاعدة بيانات الـ PostgreSQL.
    // الباك إند هو اللي هيحدث بيانات العنصر (زي الاسم والسعر لو موجودين)
    // بعد التأكد من صلاحية الربط.
    setInvoicesToReview(prev =>
      prev.map(invoice =>
        invoice.id === invoiceId
          ? {
            ...invoice,
            extractedItems: invoice.extractedItems.map(item =>
              item.id === itemId
                ? {
                  ...item,
                  recognized: true,
                  matchedProductId: productId,
                  name: matchedProduct ? matchedProduct.name : item.name, // بنحدّث الاسم لو اتربط بمنتج
                  price: matchedProduct ? matchedProduct.price : item.price, // بنحدّث السعر لو اتربط بمنتج
                }
                : item
            ),
          }
          : invoice
      )
    );
  };

  // التعامل مع إضافة عنصر جديد للفاتورة
  const handleAddItem = (invoiceId) => {
    // هنا المفروض بنبعت API call للباك إند (مثلاً: POST /api/invoices/{invoiceId}/items)
    // عشان نضيف عنصر جديد للفاتورة دي في قاعدة بيانات الـ PostgreSQL.
    // الباك إند هيولد ID جديد للعنصر.
    setInvoicesToReview(prev =>
      prev.map(invoice =>
        invoice.id === invoiceId
          ? {
            ...invoice,
            extractedItems: [
              ...invoice.extractedItems,
              { id: Date.now() + Math.random(), name: '', quantity: 1, price: 0, recognized: false }, // الـ ID ده مؤقت.
            ],
          }
          : invoice
      )
    );
  };

  // التعامل مع مسح عنصر من الفاتورة
  const handleRemoveItem = (invoiceId, itemId) => {
    // هنا المفروض بنبعت API call للباك إند (مثلاً: DELETE /api/invoices/{invoiceId}/items/{itemId})
    // عشان نمسح العنصر ده من الفاتورة في قاعدة بيانات الـ PostgreSQL.
    setInvoicesToReview(prev =>
      prev.map(invoice =>
        invoice.id === invoiceId
          ? {
            ...invoice,
            extractedItems: invoice.extractedItems.filter(item => item.id !== itemId),
          }
          : invoice
      )
    );
  };

  // تأكيد الفاتورة ونقلها لقائمة الفواتير الأساسية
  const handleConfirmInvoice = (invoiceId) => {
    const confirmedInvoice = invoicesToReview.find(inv => inv.id === invoiceId);

    if (confirmedInvoice) {
      // هنا بنجهز بيانات الفاتورة اللي تم تأكيدها عشان نبعتها للباك إند.
      // الـ ID بتاع الفاتورة لازم يكون ID فريد من الباك إند، مش رقم الفاتورة بس.
      const newInvoice = {
        id: confirmedInvoice.invoiceNumber, // ده المفروض يكون ID جاي من الباك إند
        type: 'scanned', // بنفترض إنها فاتورة جت من الـ AI
        description: confirmedInvoice.vendor,
        date: confirmedInvoice.date,
        amount: confirmedInvoice.totalAmount, // ممكن نحتاج نعيد حساب الإجمالي بعد التعديلات
        imageUrl: '', // ده placeholder، الصورة المفروض تكون متخزنة في الباك إند.
        items: confirmedInvoice.extractedItems.map(item => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          total: item.quantity * item.price,
          productId: item.matchedProductId || null,
        })),
        // هنا بنضيف بيانات مين اللي أكد الفاتورة وإمتى.
        confirmedBy: currentUser.id,
        confirmedAt: new Date().toISOString(),
      };

      // **ربط الـ Backend:**
      // هنا لازم نعمل API call للباك إند (مثلاً: POST /api/invoices/confirm).
      // الباك إند بيستقبل الفاتورة دي، وبيحفظها في جدول الفواتير الأساسي في PostgreSQL.
      // وبيغير حالتها من "تحت المراجعة" (needs_review) إلى "تم التأكيد" (confirmed).
      // وكمان بيشيلها من قائمة الفواتير اللي محتاجة مراجعة في الباك إند.
      // وكل ده بيتم ربطه بالـ tenant_id بتاع الشركة.
      setInvoices(prev => [newInvoice, ...prev]); // ده تحديث للـ state في الفرونت إند بس.
      setInvoicesToReview(prev => prev.filter(inv => inv.id !== invoiceId));
      setSelectedInvoice(null);
      showNotification(t('تم_تأكيد_الفاتورة_بنجاح'), 'success');
    }
  };

  // رفض الفاتورة
  const handleRejectInvoice = (invoiceId) => {
    // **ربط الـ Backend:**
    // هنا لازم نعمل API call للباك إند (مثلاً: POST /api/invoices/reject).
    // الباك إند بيغير حالة الفاتورة دي في PostgreSQL إلى "مرفوضة" (rejected) أو أي حالة مناسبة.
    // وكمان بيشيلها من قائمة الفواتير اللي محتاجة مراجعة.
    // وكل ده بيتم ربطه بالـ tenant_id بتاع الشركة.
    setInvoicesToReview(prev => prev.filter(inv => inv.id !== invoiceId));
    setSelectedInvoice(null);
    showNotification(t('تم_رفض_الفاتورة_بنجاح'), 'info');
  };

  return (
    <div className="flex-1 bg-gray-50 p-4 md:p-8 overflow-y-auto">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
            <AlertCircle />
            {t('invoice_corrections')}
          </h1>
          <p className="text-gray-500 text-sm">{t('invoice_corrections_subtitle')}</p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-2">
          {/* هنا ممكن نحط أزرار لإجراءات جماعية، زي "تأكيد الكل" مثلاً */}
        </div>
      </header>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Panel: Invoices to Review List */}
        <div className="md:col-span-1 bg-white rounded-xl shadow-sm border p-4 h-full max-h-[80vh] overflow-y-auto">
          <div className="relative mb-4">
            <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder={t('search_invoices_to_review')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-2 pr-10 border rounded-lg"
            />
          </div>

          {filteredInvoicesToReview.length > 0 ? (
            <ul className="space-y-2">
              {filteredInvoicesToReview.map(invoice => (
                <li
                  key={invoice.id}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${selectedInvoice?.id === invoice.id ? 'bg-indigo-50 border-indigo-200' : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  onClick={() => setSelectedInvoice(invoice)}
                >
                  <p className="font-semibold text-gray-800">{invoice.vendor}</p>
                  <p className="text-sm text-gray-600">{invoice.invoiceNumber} - {invoice.date}</p>
                  <p className="text-xs text-gray-500">
                    {t('confidence')}: {(invoice.confidenceScore * 100).toFixed(0)}%
                  </p>
                  <div className="flex justify-end mt-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                      <AlertCircle size={14} className="mr-1" /> {t('needs_review')}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <History size={48} className="mx-auto mb-2" />
              <h3 className="text-lg font-semibold">{t('no_invoices_to_review')}</h3>
              <p className="text-sm">{t('no_invoices_to_review_subtitle')}</p>
            </div>
          )}
        </div>

        {/* Right Panel: Invoice Detail and Editing */}
        <div className="md:col-span-2 bg-white rounded-xl shadow-sm border p-6 h-full max-h-[80vh] overflow-y-auto">
          {selectedInvoice ? (
            <div>
              <div className="flex justify-between items-center mb-4 pb-4 border-b">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">{t('review_invoice')}: {selectedInvoice.invoiceNumber}</h2>
                  <p className="text-gray-600">{t('vendor')}: {selectedInvoice.vendor} ({selectedInvoice.date})</p>
                  <p className="text-gray-600">{t('total')}: {formatCurrency(selectedInvoice.totalAmount)}</p>
                  <p className="text-sm text-gray-500">{t('ai_confidence')}: {(selectedInvoice.confidenceScore * 100).toFixed(0)}%</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleConfirmInvoice(selectedInvoice.id)}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2 transition-colors"
                  >
                    <CheckCircle size={18} /> {t('confirm_invoice')}
                  </button>
                  <button
                    onClick={() => handleRejectInvoice(selectedInvoice.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center gap-2 transition-colors"
                  >
                    <XCircle size={18} /> {t('reject_invoice')}
                  </button>
                </div>
              </div>

              {/* Items List for Editing - قائمة العناصر للتعديل */}
              <h3 className="text-lg font-semibold mb-3">{t('extracted_items')}</h3>
              <div className="space-y-4 mb-6">
                {selectedInvoice.extractedItems.map(item => (
                  <div key={item.id} className="border p-3 rounded-lg flex flex-col sm:flex-row sm:items-center gap-3">
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-gray-500">{t('item_name')}</label>
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => handleItemChange(selectedInvoice.id, item.id, 'name', e.target.value)}
                        className="w-full p-1 border rounded-md text-sm"
                      />
                    </div>
                    <div className="w-24">
                      <label className="block text-xs font-medium text-gray-500">{t('quantity')}</label>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => handleItemChange(selectedInvoice.id, item.id, 'quantity', parseInt(e.target.value) || 0)}
                        className="w-full p-1 border rounded-md text-sm"
                      />
                    </div>
                    <div className="w-24">
                      <label className="block text-xs font-medium text-gray-500">{t('price')}</label>
                      <input
                        type="number"
                        value={item.price}
                        onChange={(e) => handleItemChange(selectedInvoice.id, item.id, 'price', parseFloat(e.target.value) || 0)}
                        className="w-full p-1 border rounded-md text-sm"
                      />
                    </div>
                    {/* Product Normalization Dropdown - قائمة المنتجات لتوحيدها */}
                    <div className="w-48">
                      <label className="block text-xs font-medium text-gray-500">{t('match_to_product')}</label>
                      <select
                        value={item.matchedProductId || ''}
                        onChange={(e) => handleMatchProduct(selectedInvoice.id, item.id, e.target.value)}
                        className="w-full p-1 border rounded-md text-sm bg-white"
                      >
                        <option value="">{t('select_product')}</option>
                        {products.map(p => (
                          <option key={p.id} value={p.id}>{p.name}</option>
                        ))}
                      </select>
                    </div>
                    <button
                      onClick={() => handleRemoveItem(selectedInvoice.id, item.id)}
                      className="text-red-500 hover:text-red-700 p-1 mt-auto"
                      title={t('remove_item')}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={() => handleAddItem(selectedInvoice.id)}
                className="bg-gray-200 text-gray-700 px-3 py-1 rounded-lg hover:bg-gray-300 transition-colors text-sm"
              >
                {t('add_item')}
              </button>
            </div>
          ) : (
            <div className="text-center py-16 text-gray-500">
              <Package size={48} className="mx-auto mb-2" />
              <h3 className="text-lg font-semibold">{t('select_invoice_to_review')}</h3>
              <p className="text-sm">{t('select_invoice_to_review_subtitle')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InvoiceMatchingPage;
