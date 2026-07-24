import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { motion } from 'framer-motion';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface border border-border p-3 rounded-xl shadow-lg">
        <p className="text-sm font-medium text-gray-500 mb-1">{payload[0].payload.name}</p>
        <p className="text-sm font-bold text-gray-900">
          {payload[0].value} <span className="font-normal text-gray-400 text-xs ml-1">employees</span>
        </p>
      </div>
    );
  }
  return null;
};

const StatusChart = ({ data }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="h-full"
    >
      <Card className="h-full w-full flex flex-col border-gray-200/60 shadow-sm overflow-hidden">
        <CardHeader className="pb-2 shrink-0">
          <CardTitle className="text-lg text-gray-800">Employment Status</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 relative min-h-0 w-full p-2">
          <div className="absolute inset-x-2 inset-y-4">
            <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              data={data} 
              layout="vertical" 
              margin={{ top: 0, right: 20, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E2E8F0" />
              <XAxis type="number" hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                axisLine={false} 
                tickLine={false}
                tick={{ fontSize: 12, fill: '#475569' }}
                width={70}
              />
              <Tooltip cursor={{ fill: '#F1F5F9' }} content={<CustomTooltip />} />
              <Bar 
                dataKey="count" 
                radius={[0, 4, 4, 0]} 
                barSize={24}
                animationDuration={1200}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default StatusChart;
