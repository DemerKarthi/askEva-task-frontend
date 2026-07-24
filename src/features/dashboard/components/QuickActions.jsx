import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { motion } from 'framer-motion';
import { UserPlus, Download, FileText, Mail } from 'lucide-react';

const actions = [
  { name: 'Add Employee', icon: UserPlus, color: 'bg-blue-50 text-blue-600 hover:bg-blue-100 border-blue-100' },
  { name: 'Export Data', icon: Download, color: 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border-emerald-100' },
  { name: 'Reports', icon: FileText, color: 'bg-purple-50 text-purple-600 hover:bg-purple-100 border-purple-100' },
  { name: 'Invite Team', icon: Mail, color: 'bg-orange-50 text-orange-600 hover:bg-orange-100 border-orange-100' },
];

const QuickActions = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="h-full"
    >
      <Card className="h-full border-gray-200/60 shadow-sm flex flex-col">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg text-gray-800">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="grid grid-cols-2 gap-3">
            {actions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200 ${action.color}`}
                >
                  <Icon className="h-6 w-6 mb-2" />
                  <span className="text-sm font-medium">{action.name}</span>
                </motion.button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default QuickActions;
