import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { motion } from 'framer-motion';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface border border-border p-3 rounded-xl shadow-lg">
        <p className="text-sm font-medium text-gray-500 mb-1">{label}</p>
        <p className="text-sm font-bold text-primary">
          {payload[0].value} <span className="font-normal text-gray-400 text-xs ml-1">Employees</span>
        </p>
      </div>
    );
  }
  return null;
};

const EmployeeGrowthChart = ({ data }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="h-full"
    >
      <Card className="h-full w-full flex flex-col border-gray-200/60 shadow-sm overflow-hidden">
        <CardHeader className="pb-2 shrink-0">
          <CardTitle className="text-lg text-gray-800">Employee Growth</CardTitle>
          <p className="text-sm text-gray-500">Total headcount over the past 12 months</p>
        </CardHeader>
        <CardContent className="flex-1 relative min-h-0 w-full p-2">
          <div className="absolute inset-0 pt-4">
            <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorEmployees" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#64748B' }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#64748B' }}
                width={40}
              />
              <Tooltip cursor={{ stroke: '#E2E8F0', strokeWidth: 2 }} content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="employees" 
                stroke="var(--color-primary)" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorEmployees)" 
                animationDuration={1500}
              />
            </AreaChart>
          </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default EmployeeGrowthChart;
