import React from 'react';
import { cn } from '@/utils/cn';

const EmployeeAvatar = ({ initials, className }) => {
  return (
    <div 
      className={cn(
        "flex items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm",
        className
      )}
    >
      {initials}
    </div>
  );
};

export default EmployeeAvatar;
