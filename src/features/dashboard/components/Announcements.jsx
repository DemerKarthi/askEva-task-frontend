import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { motion } from 'framer-motion';
import { Megaphone, AlertCircle, RefreshCw } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useAnnouncements } from '../hooks/useAnnouncements';
import { formatDistanceToNow } from 'date-fns';
import EmptyState from '@/components/common/EmptyState';

const AnnouncementsSkeleton = () => (
  <div className="space-y-3">
    {[1, 2, 3].map((i) => (
      <div key={i} className="flex flex-col p-3 rounded-xl bg-white border border-gray-100 animate-pulse">
        <div className="flex items-center justify-between mb-2">
          <div className="h-4 w-12 bg-gray-200 rounded-full"></div>
          <div className="h-3 w-16 bg-gray-100 rounded"></div>
        </div>
        <div className="h-4 bg-gray-200 rounded w-full mb-1.5"></div>
        <div className="h-4 bg-gray-100 rounded w-2/3"></div>
      </div>
    ))}
  </div>
);

const Announcements = () => {
  const { announcements, loading, error, refetch } = useAnnouncements(5);
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="h-full"
    >
      <Card className="h-full border-gray-200/60 shadow-sm flex flex-col bg-gradient-to-br from-surface to-blue-50/30">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-blue-600" />
            <CardTitle className="text-lg text-gray-800">Announcements</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="flex-1 min-h-[200px]">
          {loading ? (
            <AnnouncementsSkeleton />
          ) : error ? (
            <EmptyState 
              icon={AlertCircle}
              title="Failed to load announcements"
              description="Could not connect to the server."
              action={<button onClick={() => refetch()} className="flex items-center gap-2 text-primary text-sm font-medium hover:underline"><RefreshCw className="h-4 w-4" /> Retry</button>}
            />
          ) : announcements.length === 0 ? (
            <EmptyState 
              icon={Megaphone}
              title="No active announcements"
              description="Updates will appear here."
            />
          ) : (
            <div className="space-y-3">
              {announcements.map((item, index) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="group flex flex-col p-3 rounded-xl bg-white dark:bg-surface border border-gray-100 dark:border-border hover:border-blue-200 dark:hover:border-blue-900 hover:shadow-sm transition-all"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={cn(
                      "text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full",
                      item.priority === 'high' ? 'bg-red-100 text-red-700 dark:bg-red-900/30' :
                      item.priority === 'medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30' :
                      'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30'
                    )}>
                      {item.priority}
                    </span>
                    <span className="text-xs text-gray-400 font-medium">
                      {item.createdAt ? formatDistanceToNow(new Date(item.createdAt), { addSuffix: true }) : ''}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-foreground group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h4>
                  {item.description && (
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default Announcements;
