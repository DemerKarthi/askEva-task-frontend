import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, Calendar, Briefcase, MapPin, DollarSign, Building } from 'lucide-react';
import EmployeeAvatar from './EmployeeAvatar';
import EmployeeStatusBadge from './EmployeeStatusBadge';

const DetailRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-4 py-3 border-b border-gray-100 last:border-0">
    <div className="mt-0.5 text-gray-400">
      <Icon className="w-5 h-5" />
    </div>
    <div className="flex flex-col">
      <span className="text-sm text-gray-500 font-medium">{label}</span>
      <span className="text-gray-900">{value || 'N/A'}</span>
    </div>
  </div>
);

const EmployeeDrawer = ({ employee, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/40 z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
              <h2 className="text-lg font-semibold text-gray-800">Employee Details</h2>
              <button 
                onClick={onClose}
                className="p-2 -mr-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto w-full p-6">
              {employee && (
                <div className="space-y-6">
                  {/* Profile Header */}
                  <div className="flex items-center gap-4">
                    <EmployeeAvatar initials={employee.avatar} className="w-16 h-16 text-xl" />
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{employee.name}</h3>
                      <p className="text-gray-500">{employee.role} &bull; {employee.department}</p>
                      <div className="mt-2 text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Employee ID: {employee.id}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                     <EmployeeStatusBadge status={employee.status} />
                  </div>

                  <hr className="border-gray-100" />

                  {/* Details */}
                  <div className="space-y-1">
                    <DetailRow icon={Mail} label="Email Address" value={employee.email} />
                    <DetailRow icon={Phone} label="Phone Number" value={employee.phone} />
                    <DetailRow icon={MapPin} label="Physical Address" value={employee.address} />
                    <DetailRow icon={Building} label="Department" value={employee.department} />
                    <DetailRow icon={Briefcase} label="Designation / Role" value={employee.role} />
                    <DetailRow icon={Calendar} label="Joining Date" value={employee.joiningDate} />
                    <DetailRow icon={DollarSign} label="Annual Base Salary" value={employee.salary ? `$${employee.salary.toLocaleString()}` : ''} />
                  </div>
                  
                  <hr className="border-gray-100" />
                  
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Manager Notes</h4>
                    <p className="text-sm text-gray-500 italic">No notes have been added for this employee yet.</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default EmployeeDrawer;
