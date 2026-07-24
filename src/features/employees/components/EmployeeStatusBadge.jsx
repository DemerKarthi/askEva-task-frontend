import React from 'react';
import { cn } from '@/utils/cn';

const EmployeeStatusBadge = ({ status }) => {
  const getStatusStyles = () => {
    switch (status) {
      case 'Active':
        return 'bg-emerald-50 text-emerald-700 border border-emerald-200';
      case 'Probation':
        return 'bg-amber-50 text-amber-700 border border-amber-200';
      case 'On Leave':
        return 'bg-blue-50 text-blue-700 border border-blue-200';
      case 'Inactive':
        return 'bg-red-50 text-red-700 border border-red-200';
      default:
        return 'bg-gray-50 text-gray-700 border border-gray-200';
    }
  };

  return (
    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium", getStatusStyles())}>
      {status}
    </span>
  );
};

export default EmployeeStatusBadge;
