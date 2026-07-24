import React from 'react';
import { Card, CardContent } from '@/components/common/Card';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/utils/cn';

const StatCard = ({ title, value, change, trend, icon: Icon, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <Card className="hover:shadow-md transition-shadow duration-300 border-gray-200/60 h-full">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500">{title}</h3>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">{value}</h2>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <span
              className={cn(
                "flex items-center font-medium",
                trend === 'up' && "text-emerald-600",
                trend === 'down' && "text-red-600",
                trend === 'neutral' && "text-gray-500",
              )}
            >
              {trend === 'up' && <TrendingUp className="mr-1 h-3.5 w-3.5" />}
              {trend === 'down' && <TrendingDown className="mr-1 h-3.5 w-3.5" />}
              {trend === 'neutral' && <Minus className="mr-1 h-3.5 w-3.5" />}
              {change}
            </span>
            <span className="ml-2 text-gray-400">vs last period</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default StatCard;
