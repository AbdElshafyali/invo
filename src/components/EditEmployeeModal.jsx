import React, { useState, useEffect } from 'react';
import { X, UserRoundPen } from 'lucide-react';
import { useNotification } from './NotificationContext';
import { useTranslation } from 'react-i18next'; // Added this import

const EditEmployeeModal = ({ isOpen, onClose, employee, onUpdateEmployee }) => {
  const { t } = useTranslation(); // Added this line
  // المودال ده عشان نعدل بيانات موظف موجود.
  // الدالة `onUpdateEmployee` بتتبعت هنا من المكون الأب (`EmployeesPage`)،
  // وفي تطبيق حقيقي، الدالة دي هتعمل API call للباك إند (PostgreSQL)
  // عشان تحدث بيانات الموظف ده، والباك إند هيتأكد من صلاحية التعديل وربطه بالـ tenant_id بتاع الشركة.
  const { showNotification } = useNotification();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    department: '',
    hireDate: '',
    baseSalary: '',
    imageUrl: '',
    status: 'Active',
  });

  useEffect(() => {
    if (isOpen && employee) {
                setFormData({
                  name: employee.name || '',
                  email: employee.email || '',
                  phone: employee.phone || '',
                  position: employee.position || '',
                  department: employee.department || '',
                  hireDate: employee.hireDate ? employee.hireDate.split('T')[0] : '',
                  baseSalary: String(employee.baseSalary || 0), // Default to 0 for numbers
                  imageUrl: employee.imageUrl || '',
                  status: employee.status || 'Active',
                });    }
  }, [isOpen, employee]);

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'imageUrl' && files && files[0]) {
      const file = files[0];
      // في تطبيق حقيقي: الصورة الجديدة دي هتترفع على خدمة تخزين سحابية (زي AWS S3).
      // وبعد ما تترفع، بناخد الـ URL بتاعها وبنخزنه في الـ formData وبنبعته للباك إند عشان يتحدث في قاعدة البيانات.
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
    if (!formData.email) newErrors.push(t('email_is_required'));
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.push(t('invalid_email_format'));
    if (!formData.position) newErrors.push(t('position_is_required'));
    if (!formData.department) newErrors.push(t('department_is_required'));
    if (!formData.hireDate) newErrors.push(t('hire_date_is_required'));
    if (!formData.baseSalary || parseFloat(formData.baseSalary) <= 0) newErrors.push(t('base_salary_positive_number'));
    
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
    // هنا المفروض بنعمل API call للباك إند (مثلاً: PUT /api/employees/{employee.id})
    // وبنبعت فيه بيانات الموظف المحدثة (`formData`).
    // الباك إند بيحدث بيانات الموظف ده في قاعدة بيانات الـ PostgreSQL،
    // وبيتحقق من إن الموظف ده موجود وتابع للـ `tenant_id` بتاع الشركة اللي اليوزر الحالي تبعها.
    onUpdateEmployee({
      ...formData,
      baseSalary: parseFloat(formData.baseSalary),
      id: employee.id, // بنضمن إن الـ ID يفضل زي ما هو عشان نحدث نفس الموظف.
    });
    onClose();
    showNotification(t('employee_data_updated_successfully'), 'success');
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
            <UserRoundPen size={28} className="text-indigo-600" />
            {t('edit_employee_modal_title')}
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
                    <UserRoundPen size={32} />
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
              <UserRoundPen size={18} />
              {t('update_data_button')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEmployeeModal;