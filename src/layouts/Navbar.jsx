import React from 'react';
import { Search, Bell, Sun, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const { user } = useAuth();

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
          <button className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-100 text-gray-500 transition-colors">
            <Sun className="h-5 w-5" />
          </button>
          
          <button className="relative flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-100 text-gray-500 transition-colors">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 border-2 border-surface"></span>
          </button>

          {/* Profile Dropdown Placeholder */}
          <button className="ml-2 flex items-center gap-2 rounded-full p-1 hover:bg-gray-100 transition-colors">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
              {user?.name?.charAt(0) || <User className="h-4 w-4" />}
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
