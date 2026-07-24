import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Briefcase, Calendar, Building2, User } from 'lucide-react';

const MyProfileDialog = ({ isOpen, onClose, user }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="w-full max-w-md bg-surface border border-border shadow-2xl rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-border bg-gray-50/50 dark:bg-white/5">
              <h2 className="text-lg font-semibold text-foreground">My Profile</h2>
              <button 
                onClick={onClose} 
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-full p-1 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 flex flex-col items-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-2xl font-bold text-white mb-4 shadow-sm">
                {user?.name?.charAt(0) || <User className="h-8 w-8" />}
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-1">{user?.name || 'Administrator'}</h3>
              <p className="text-sm font-medium text-primary mb-6">{user?.role || 'System Admin'}</p>

              <div className="w-full space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-xl border border-border bg-gray-50/50 dark:bg-white/5">
                  <div className="p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm text-gray-500">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Email Address</p>
                    <p className="text-sm text-foreground font-medium">{user?.email || 'admin@company.com'}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 rounded-xl border border-border bg-gray-50/50 dark:bg-white/5">
                    <div className="p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm text-gray-500">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Department</p>
                      <p className="text-sm text-foreground font-medium">{user?.department || 'Operations'}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl border border-border bg-gray-50/50 dark:bg-white/5">
                    <div className="p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm text-gray-500">
                      <Calendar className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Joined</p>
                      <p className="text-sm text-foreground font-medium">{user?.joinedDate || 'Jan 2024'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-gray-50/50 dark:bg-white/5 border-t border-border flex justify-end">
              <button 
                onClick={onClose}
                className="px-4 py-2 bg-white dark:bg-gray-800 text-foreground text-sm font-medium border border-border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default MyProfileDialog;
