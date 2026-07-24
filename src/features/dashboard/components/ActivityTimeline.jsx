import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { motion } from 'framer-motion';
import { UserPlus, Settings, Calendar, Bell } from 'lucide-react';
import { cn } from '@/utils/cn';

const ActivityTimeline = ({ data }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'add': return <UserPlus className="h-4 w-4 text-blue-600" />;
      case 'update': return <Settings className="h-4 w-4 text-emerald-600" />;
      case 'leave': return <Calendar className="h-4 w-4 text-purple-600" />;
      case 'system': return <Bell className="h-4 w-4 text-orange-600" />;
      default: return <Bell className="h-4 w-4 text-gray-600" />;
    }
  };

  const getIconBg = (type) => {
    switch (type) {
      case 'add': return 'bg-blue-100 ring-4 ring-blue-50';
      case 'update': return 'bg-emerald-100 ring-4 ring-emerald-50';
      case 'leave': return 'bg-purple-100 ring-4 ring-purple-50';
      case 'system': return 'bg-orange-100 ring-4 ring-orange-50';
      default: return 'bg-gray-100 ring-4 ring-gray-50';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="h-full"
    >
      <Card className="h-full border-gray-200/60 shadow-sm flex flex-col">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg text-gray-800">Activity Timeline</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gray-200"></div>
          <div className="space-y-6 relative ml-2">
            {data.map((activity, index) => (
              <motion.div 
                key={activity.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex gap-4"
              >
                <div className={cn(
                  "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                  getIconBg(activity.type)
                )}>
                  {getIcon(activity.type)}
                </div>
                <div className="flex flex-col pt-1.5">
                  <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                  <span className="text-xs text-gray-500 mt-0.5">{activity.time}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ActivityTimeline;
