import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from '@/components/common/Button';

// Mock options (usually fetched from backend)
const departments = ['Engineering', 'Sales', 'Marketing', 'HR', 'Finance', 'Operations'];
const statuses = ['Active', 'Probation', 'On Leave', 'Inactive'];

const InputField = ({ label, type = 'text', register, error, name, required = true, ...props }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-medium text-gray-700">{label} {required && <span className="text-red-500">*</span>}</label>
    <input
      type={type}
      className={`border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${error ? 'border-red-500 focus:ring-red-200 focus:border-red-500' : 'border-gray-200'}`}
      {...register(name, { required: required ? `${label} is required` : false })}
      {...props}
    />
    {error && <span className="text-xs text-red-500">{error.message}</span>}
  </div>
);

const EmployeeDialog = ({ isOpen, onClose, employee, onSave }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    if (isOpen) {
      if (employee) {
        reset({
          ...employee,
        });
      } else {
         reset({
            firstName: '', lastName: '', email: '', phone: '', address: '',
            department: '', role: '', joiningDate: '', salary: '', status: 'Active'
         });
      }
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen, employee, reset]);

  const onSubmit = (data) => {
    onSave(data);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden z-10"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
              <h2 className="text-lg font-semibold text-gray-800">
                {employee ? 'Edit Employee' : 'Add New Employee'}
              </h2>
              <button onClick={onClose} className="p-2 -mr-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6">
              <form id="employee-form" onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                
                {/* Personal Information */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-100">Personal Information</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField label="First Name" name="firstName" register={register} error={errors.firstName} />
                    <InputField label="Last Name" name="lastName" register={register} error={errors.lastName} />
                    <InputField label="Email Address" type="email" name="email" register={register} error={errors.email} />
                    <InputField label="Phone Number" name="phone" register={register} error={errors.phone} />
                    <div className="sm:col-span-2">
                      <InputField label="Physical Address" name="address" register={register} error={errors.address} required={false} />
                    </div>
                  </div>
                </div>

                {/* Employment Information */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-100">Employment Information</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-medium text-gray-700">Department <span className="text-red-500">*</span></label>
                      <select 
                        {...register('department', { required: 'Department is required' })}
                        className={`border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${errors.department ? 'border-red-500' : 'border-gray-200'}`}
                      >
                        <option value="">Select Department</option>
                        {departments.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                      {errors.department && <span className="text-xs text-red-500">{errors.department.message}</span>}
                    </div>

                    <InputField label="Designation / Role" name="role" register={register} error={errors.role} />
                    <InputField label="Joining Date" type="date" name="joiningDate" register={register} error={errors.joiningDate} />
                    <InputField label="Annual Salary ($)" type="number" name="salary" register={register} error={errors.salary} />
                    
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-medium text-gray-700">Employment Status</label>
                      <select 
                        {...register('status')}
                        className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      >
                        {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50/50">
              <Button variant="outline" onClick={onClose} className="bg-white">
                Cancel
              </Button>
              <Button type="submit" form="employee-form">
                {employee ? 'Save Changes' : 'Create Employee'}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default EmployeeDialog;
