import React from 'react';
import { format } from 'date-fns';
import { RefreshCcw } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { motion } from 'framer-motion';

const DashboardHeader = ({ onRefresh, isRefreshing }) => {
  const currentDate = format(new Date(), 'EEEE, MMMM do, yyyy');

  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4"
    >
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard Overview</h1>
        <p className="text-sm text-gray-500 font-medium">
          {currentDate}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Button 
          variant="outline" 
          onClick={onRefresh}
          className="bg-white"
        >
          <RefreshCcw className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin text-primary' : 'text-gray-500'}`} />
          Refresh Data
        </Button>
      </div>
    </motion.div>
  );
};

export default DashboardHeader;
