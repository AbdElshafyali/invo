import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BarChart, ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, Bar, PieChart, Pie, Cell, Legend, Sector } from 'recharts';
import { Briefcase, Users, UserCheck, UserX, ClipboardCheck } from 'lucide-react';
import { useSettings } from '../SettingsContext';

const EmployeeDashboard = ({ employees, normalizationLogs }) => {
  // لوحة التحكم دي بتعرض إحصائيات عن الموظفين.
  // البيانات دي بتيجي كـ `prop` من المكون الأب (`EmployeesPage`)،
  // وفي التطبيق الحقيقي، البيانات دي كلها المفروض بتكون جاية من الباك إند (PostgreSQL)
  // ومتربطة بالـ tenant_id بتاع الشركة عشان كل شركة تشوف موظفينها بس.
  const { t } = useTranslation();
  const { formatCurrency } = useSettings();
  const departmentData = useMemo(() => {
    const counts = employees.reduce((acc, emp) => {
      const dept = emp.department || t('غير_متاح');
      acc[dept] = (acc[dept] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts).map(([name, value]) => ({ name, [t('عدد_الموظفين')]: value }));
  }, [employees, t]);

  const statusData = useMemo(() => {
    const counts = employees.reduce((acc, emp) => {
      const status = emp.status || t('غير_متاح');
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [employees, t]);

  const COLORS = {
    'Active': '#22c55e',
    'On Leave': '#f59e0b',
    'Terminated': '#ef4444',
  };

  const totalEmployees = employees.length;
  const averageSalary = totalEmployees > 0 ? (employees.reduce((sum, emp) => sum + emp.baseSalary, 0) / totalEmployees) : 0;

  // إجمالي عدد عمليات توحيد المنتجات اللي عملها كل الموظفين
  const totalNormalizationActions = normalizationLogs.filter(
    log => log.action === 'mapped' || log.action === 'created'
  ).length;

  const renderActiveShape = (props) => {
    // ... (omitted for brevity - standard recharts active shape logic)
    const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload } = props;
    return (
      <g>
        <text x={cx} y={cy} dy={-5} textAnchor="middle" fill="#333" className="font-bold text-lg">{t(payload.name.toLowerCase().replace(' ', '_'), payload.name)}</text>
        <text x={cx} y={cy} dy={15} textAnchor="middle" fill="#666">{t('عدد_الموظفين_القوسين', '( {{count}} موظف )', { count: payload.value })}</text>
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
        />
        <Sector
          cx={cx}
          cy={cy}
          startAngle={startAngle}
          endAngle={endAngle}
          innerRadius={outerRadius + 6}
          outerRadius={outerRadius + 10}
          fill={fill}
        />
      </g>
    );
  };
  
  const [activeIndex, setActiveIndex] = React.useState(0);
  const onPieEnter = (_, index) => setActiveIndex(index);


  return (
    <div className="bg-white p-4 md:p-6 rounded-2xl shadow-md mb-6 border">
      <h3 className="text-xl font-bold text-gray-800 mb-6">{t('لوحة_تحكم_الموظفين')}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Stat Cards */}
        <div className="bg-blue-50 p-4 rounded-xl flex items-center gap-4">
            <div className="p-3 rounded-full bg-blue-200"><Users size={24} className="text-blue-600"/></div>
            <div><p className="text-sm text-blue-800">{t('اجمالي_الموظفين')}</p><p className="text-2xl font-bold text-blue-900">{totalEmployees}</p></div>
        </div>
        <div className="bg-green-50 p-4 rounded-xl flex items-center gap-4">
            <div className="p-3 rounded-full bg-green-200"><UserCheck size={24} className="text-green-600"/></div>
            <div><p className="text-sm text-green-800">{t('متوسط_الراتب')}</p><p className="text-2xl font-bold text-green-900">{formatCurrency(averageSalary)}</p></div>
        </div>
        {/* New StatCard for Total Normalization Actions */}
        <div className="bg-purple-50 p-4 rounded-xl flex items-center gap-4">
            <div className="p-3 rounded-full bg-purple-200"><ClipboardCheck size={24} className="text-purple-600"/></div>
            <div><p className="text-sm text-purple-800">{t('اجمالي_توحيد_المنتجات')}</p><p className="text-2xl font-bold text-purple-900">{totalNormalizationActions}</p></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Department Bar Chart */}
        <div className="h-80">
          <h4 className="font-semibold text-gray-700 mb-2">{t('توزيع_الموظفين_حسب_القسم')}</h4>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={departmentData} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" allowDecimals={false} />
              <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 12}} />
              <Tooltip cursor={{fill: 'rgba(239, 246, 255, 0.5)'}} formatter={(value) => [`${value} ${t('موظف')}`, t('العدد')]} />
              <Bar dataKey={t('عدد_الموظفين')} fill="#4f46e5" barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        {/* Status Pie Chart */}
        <div className="h-80">
          <h4 className="font-semibold text-gray-700 mb-2">{t('حالة_الموظفين')}</h4>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                activeIndex={activeIndex}
                activeShape={renderActiveShape}
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={90}
                dataKey="value"
                onMouseEnter={onPieEnter}
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[entry.name] || '#8884d8'} />
                ))}
              </Pie>
              <Legend iconType="circle" formatter={(value) => t(value.toLowerCase().replace(' ', '_'), value)} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
