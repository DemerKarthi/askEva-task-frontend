import React, { useState } from 'react';
import { Search, Sun, Moon } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../context/ThemeContext';
import MyProfileDialog from '../components/common/MyProfileDialog';
import NotificationDropdown from './components/NotificationDropdown';
import ProfileDropdown from './components/ProfileDropdown';

const Navbar = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  
  const [showProfileDialog, setShowProfileDialog] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border bg-surface px-6 shadow-sm">
      <div className="flex items-center gap-4">
        {/* Breadcrumb Placeholder */}
        <div className="hidden sm:flex text-sm text-gray-500 font-medium">
          <span className="text-gray-400">Application</span>
          <span className="mx-2">/</span>
          <span className="text-foreground">Dashboard</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Search Placeholder */}
        <div className="relative hidden md:flex items-center">
          <Search className="absolute ml-3 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search everything..."
            className="h-9 w-64 rounded-full border border-border bg-background pl-10 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme} 
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          
          <NotificationDropdown />
          
          <ProfileDropdown onOpenProfileDialog={() => setShowProfileDialog(true)} />
        </div>
      </div>
      
      {/* Profile Dialog */}
      <MyProfileDialog 
        isOpen={showProfileDialog}
        onClose={() => setShowProfileDialog(false)}
        user={user}
      />
    </header>
  );
};

export default Navbar;
