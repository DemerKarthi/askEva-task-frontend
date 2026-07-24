import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { motion } from 'framer-motion';
import { Megaphone } from 'lucide-react';
import { cn } from '@/utils/cn';

const Announcements = ({ data }) => {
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
        <CardContent className="flex-1">
          <div className="space-y-3">
            {data.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="group flex flex-col p-3 rounded-xl bg-white border border-gray-100 hover:border-blue-200 hover:shadow-sm transition-all"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={cn(
                    "text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full",
                    item.category === 'HR' ? 'bg-purple-100 text-purple-700' :
                    item.category === 'Event' ? 'bg-orange-100 text-orange-700' :
                    'bg-emerald-100 text-emerald-700'
                  )}>
                    {item.category}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">{item.date}</span>
                </div>
                <h4 className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h4>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default Announcements;
