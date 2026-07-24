import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { motion } from 'framer-motion';
import { UserPlus, Settings, Calendar, Bell, UserMinus, AlertCircle, RefreshCw, Building2 } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useActivities } from '../hooks/useActivities';
import { formatDistanceToNow } from 'date-fns';
import EmptyState from '@/components/common/EmptyState';

const ActivityTimelineSkeleton = () => (
  <div className="space-y-6 relative ml-2">
    {[1, 2, 3, 4, 5].map((i) => (
      <div key={i} className="flex gap-4 animate-pulse">
        <div className="relative z-10 flex h-8 w-8 shrink-0 rounded-full bg-gray-200 dark:bg-gray-800"></div>
        <div className="flex flex-col pt-1.5 w-full">
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-3/4 mb-2"></div>
          <div className="h-3 bg-gray-100 dark:bg-gray-800/50 rounded w-1/4"></div>
        </div>
      </div>
    ))}
  </div>
);

const ActivityTimeline = () => {
  const { activities, loading, error, refetch } = useActivities(5);
  const getIcon = (type) => {
    switch (type) {
      case 'EMPLOYEE_CREATED': return <UserPlus className="h-4 w-4 text-blue-600" />;
      case 'EMPLOYEE_UPDATED': return <Settings className="h-4 w-4 text-emerald-600" />;
      case 'EMPLOYEE_DELETED': return <UserMinus className="h-4 w-4 text-red-600" />;
      case 'DEPARTMENT_CHANGED': return <Building2 className="h-4 w-4 text-indigo-600" />;
      case 'STATUS_CHANGED': return <Calendar className="h-4 w-4 text-purple-600" />;
      default: return <Bell className="h-4 w-4 text-gray-600" />;
    }
  };

  const getIconBg = (type) => {
    switch (type) {
      case 'EMPLOYEE_CREATED': return 'bg-blue-100 ring-4 ring-blue-50 dark:bg-blue-900/30 dark:ring-blue-900/10';
      case 'EMPLOYEE_UPDATED': return 'bg-emerald-100 ring-4 ring-emerald-50 dark:bg-emerald-900/30 dark:ring-emerald-900/10';
      case 'EMPLOYEE_DELETED': return 'bg-red-100 ring-4 ring-red-50 dark:bg-red-900/30 dark:ring-red-900/10';
      case 'DEPARTMENT_CHANGED': return 'bg-indigo-100 ring-4 ring-indigo-50 dark:bg-indigo-900/30 dark:ring-indigo-900/10';
      case 'STATUS_CHANGED': return 'bg-purple-100 ring-4 ring-purple-50 dark:bg-purple-900/30 dark:ring-purple-900/10';
      default: return 'bg-gray-100 ring-4 ring-gray-50 dark:bg-gray-800 dark:ring-gray-900/10';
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
        <CardContent className="flex-1 relative min-h-[300px]">
          {loading ? (
            <ActivityTimelineSkeleton />
          ) : error ? (
            <EmptyState 
              icon={AlertCircle}
              title="Failed to load activity"
              description="Could not connect to the server."
              action={<button onClick={() => refetch()} className="flex items-center gap-2 text-primary text-sm font-medium hover:underline"><RefreshCw className="h-4 w-4" /> Retry</button>}
            />
          ) : activities.length === 0 ? (
            <EmptyState 
              icon={Bell}
              title="No activity yet"
              description="System events will appear here."
            />
          ) : (
            <>
              <div className="absolute left-8 top-0 bottom-0 w-px bg-border"></div>
              <div className="space-y-6 relative ml-2">
                {activities.map((activity, index) => (
                  <motion.div 
                    key={activity.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className={cn(
                      "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full mt-0.5",
                      getIconBg(activity.type)
                    )}>
                      {getIcon(activity.type)}
                    </div>
                    <div className="flex flex-col">
                      <p className="text-sm font-medium text-foreground">{activity.message}</p>
                      <span className="text-xs text-gray-500 mt-0.5">
                        {activity.createdAt ? formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true }) : activity.time}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ActivityTimeline;
