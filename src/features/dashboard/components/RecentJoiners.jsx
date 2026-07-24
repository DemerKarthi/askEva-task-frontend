import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { useNavigate } from 'react-router-dom';

const RecentJoiners = ({ data }) => {
  const navigate = useNavigate();

  console.log("!!!!!!!!! joiner", { data })
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="h-full"
    >
      <Card className="h-full border-gray-200/60 shadow-sm flex flex-col">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg text-gray-800">Recent Joiners</CardTitle>
            <button onClick={() => navigate('/employees')} className="text-sm font-medium text-primary hover:text-primary-hover cursor-pointer transition-colors">
              View All
            </button>
          </div>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="space-y-4">
            {data.map((joiner, index) => (
              <motion.div
                key={joiner.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                    {joiner.avatar}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">{joiner.name}</h4>
                    <p className="text-xs text-gray-500">{joiner.designation} &bull; {joiner.department}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={cn(
                    "px-2 py-0.5 rounded-full text-xs font-medium border",
                    joiner.status === 'Active'
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-amber-50 text-amber-700 border-amber-200"
                  )}>
                    {joiner.status}
                  </span>
                  <span className="text-[10px] text-gray-400">{joiner.joiningDate}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default RecentJoiners;
