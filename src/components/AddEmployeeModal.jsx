import React, { useState } from 'react';
import { X, UserPlus } from 'lucide-react';
import { useNotification } from './NotificationContext';
import { useTranslation } from 'react-i18next'; // Added this import

const AddEmployeeModal = ({ isOpen, onClose, onAddEmployee }) => {
  const { t } = useTranslation(); // Added this line
  // المودال ده عشان نضيف موظف جديد.
  // الدالة `onAddEmployee` بتتبعت هنا من المكون الأب (`EmployeesPage`)،
  // وفي تطبيق حقيقي، الدالة دي هتعمل API call للباك إند (PostgreSQL)
  // عشان تحفظ بيانات الموظف الجديد، وتربطه بالـ tenant_id بتاع الشركة.
  const { showNotification } = useNotification();
  const initialState = {
    name: '',
    email: '',
    phone: '',
    position: '',
    department: '',
    hireDate: '',
    baseSalary: '',
    imageUrl: '',
    status: 'Active',
  };
  const [formData, setFormData] = useState(initialState);
  // const [errors, setErrors] = useState({}); // Removed local error state

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'imageUrl' && files && files[0]) {
      const file = files[0];
      // في تطبيق حقيقي: الصورة دي هتترفع على خدمة تخزين سحابية (زي AWS S3).
      // وبعد ما تترفع، بناخد الـ URL بتاعها وبنخزنه في الـ formData وبنبعته للباك إند.
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, imageUrl: reader.result }));
      };
      reader.readAsDataURL(file);
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const validateForm = () => {
    // التحقق من البيانات هنا في الفرونت إند عشان نحسن تجربة المستخدم (UX).
    // لكن التحقق الأهم لازم يتم في الباك إند (server-side validation) عشان الأمان وضمان سلامة البيانات.
    const newErrors = [];
    if (!formData.name) newErrors.push(t('name_is_required'));
    else if (formData.name.length < 3) newErrors.push(t('name_min_length'));
    if (!formData.email) newErrors.push(t('email_is_required'));
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.push(t('invalid_email_format'));
    if (!formData.position) newErrors.push(t('position_is_required'));
    else if (formData.position.length < 3) newErrors.push(t('position_min_length'));
    if (!formData.department) newErrors.push(t('department_is_required'));
    else if (formData.department.length < 2) newErrors.push(t('department_min_length'));
    if (!formData.hireDate) newErrors.push(t('hire_date_is_required'));
    if (!formData.baseSalary || parseFloat(formData.baseSalary) <= 0) newErrors.push(t('base_salary_positive_number'));
    else if (isNaN(parseFloat(formData.baseSalary))) newErrors.push(t('base_salary_must_be_number'));
    if (formData.phone && !/^\d{10,15}$/.test(formData.phone)) newErrors.push(t('invalid_phone_format'));
    
    if (newErrors.length > 0) {
      showNotification(newErrors.join(' '), 'error');
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    // **ربط الـ Backend:**
    // هنا المفروض بنعمل API call للباك إند (مثلاً: POST /api/employees)
    // وبنبعت فيه بيانات الموظف الجديد (`formData`).
    // الباك إند بيخزن الموظف ده في قاعدة بيانات الـ PostgreSQL، وبيولد له ID فريد (مش Date.now()).
    // كمان الباك إند بيربط الموظف ده بالـ `tenant_id` بتاع الشركة اللي اليوزر الحالي تبعها.
    // الـ `transactions` و `attendance` المفروض يتجهزوا في الباك إند كـ arrays فاضية أو قيم افتراضية.
    onAddEmployee({
      ...formData,
      id: Date.now(), // الـ ID ده مؤقت في الفرونت إند، الباك إند بيولد الـ ID الحقيقي.
      baseSalary: parseFloat(formData.baseSalary),
      transactions: [], // دي المفروض الباك إند هو اللي بيتحكم فيها
      attendance: [], // ودي كمان الباك إند هو اللي بيتحكم فيها
    });
    setFormData(initialState);
    onClose();
    showNotification(t('employee_added_successfully'), 'success');
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 md:p-8 mx-4 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
            <UserPlus size={28} className="text-indigo-600" />
            {t('add_new_employee_modal_title')}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('employee_name_label')}</label>
              <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder={t('employee_name_placeholder')} className="w-full p-2 border rounded-lg border-gray-300" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('email_label')}</label>
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="example@company.com" className="w-full p-2 border rounded-lg border-gray-300" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('phone_label')}</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="01xxxxxxxxx" className="w-full p-2 border rounded-lg border-gray-300" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('hire_date_label')}</label>
              <input type="date" name="hireDate" value={formData.hireDate} onChange={handleInputChange} className="w-full p-2 border rounded-lg border-gray-300" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('position_label')}</label>
              <input type="text" name="position" value={formData.position} onChange={handleInputChange} placeholder={t('position_placeholder')} className="w-full p-2 border rounded-lg border-gray-300" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('department_label')}</label>
              <input type="text" name="department" value={formData.department} onChange={handleInputChange} placeholder={t('department_placeholder')} className="w-full p-2 border rounded-lg border-gray-300" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('base_salary_label')}</label>
              <input type="number" name="baseSalary" value={formData.baseSalary} onChange={handleInputChange} placeholder="5000" className="w-full p-2 border rounded-lg border-gray-300" />
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('status_label')}</label>
              <select name="status" value={formData.status} onChange={handleInputChange} className="w-full p-2 border rounded-lg border-gray-300 bg-white">
                <option value="Active">{t('active')}</option>
                <option value="On Leave">{t('on_leave')}</option>
                <option value="Terminated">{t('terminated')}</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('employee_image_label')}</label>
              <div className="mt-1 flex items-center gap-4">
                {formData.imageUrl ? (
                  <img src={formData.imageUrl} alt="Preview" className="w-20 h-20 rounded-full object-cover" />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                    <UserPlus size={32} />
                  </div>
                )}
                <input 
                  type="file"
                  name="imageUrl"
                  accept="image/*"
                  onChange={handleInputChange}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <button type="button" onClick={onClose} className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
              {t('cancel')}
            </button>
            <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2">
              <UserPlus size={18} />
              {t('save_employee_button')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEmployeeModal;