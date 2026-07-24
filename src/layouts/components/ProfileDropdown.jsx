import React, { useState, useRef, useEffect } from 'react';
import { User, LogOut, Settings, UserCircle, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/context/ThemeContext';

const ProfileDropdown = ({ onOpenProfileDialog }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  
  const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative ml-2" ref={profileRef}>
      <button 
        onClick={() => setShowProfile(!showProfile)}
        className="flex items-center gap-2 rounded-full p-1 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
          {user?.name?.charAt(0) || <User className="h-4 w-4" />}
        </div>
      </button>

      <AnimatePresence>
        {showProfile && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-56 rounded-xl border border-border bg-surface shadow-lg flex flex-col z-50 overflow-hidden py-1"
          >
            <div className="px-4 py-3 border-b border-border bg-gray-50/50 dark:bg-white/5">
              <p className="text-sm font-medium text-foreground">{user?.name || 'Administrator'}</p>
              <p className="text-xs text-gray-500 truncate">{user?.email || 'admin@company.com'}</p>
            </div>
            
            <div className="p-1 border-b border-border">
              <button 
                onClick={() => { setShowProfile(false); onOpenProfileDialog(); }}
                className="flex w-full items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-colors"
              >
                <UserCircle className="h-4 w-4" /> My Profile
              </button>
              <button className="flex w-full items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-colors opacity-75 cursor-not-allowed">
                <Settings className="h-4 w-4" /> Settings
              </button>
              <button 
                onClick={toggleTheme}
                className="flex w-full items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-colors"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />} 
                {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>

            <div className="p-1">
              <button 
                onClick={logout}
                className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors font-medium border-t border-transparent dark:border-red-900/10 mt-1"
              >
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileDropdown;
