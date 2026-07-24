import React from 'react';
import { Search, RotateCcw, Download } from 'lucide-react';
import { Button } from '@/components/common/Button';

const EmployeeToolbar = ({ 
  searchQuery, 
  setSearchQuery, 
  filters, 
  setFilters, 
  filterOptions, 
  resetFilters,
  onExport 
}) => {
  return (
    <div className="flex flex-col lg:flex-row gap-4 p-4 bg-white border-b border-gray-200">
      <div className="relative flex-1 max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-shadow"
          placeholder="Search by name, email, or ID..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <select
          className="block w-36 py-2 px-3 border border-border rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          value={filters.department}
          onChange={(e) => setFilters({ ...filters, department: e.target.value })}
        >
          <option value="">All Depts</option>
          {filterOptions.departments.map(dept => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>

        <select
          className="block w-36 py-2 px-3 border border-border rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          value={filters.role}
          onChange={(e) => setFilters({ ...filters, role: e.target.value })}
        >
          <option value="">All Roles</option>
          {filterOptions.roles.map(role => (
            <option key={role} value={role}>{role}</option>
          ))}
        </select>

        <select
          className="block w-36 py-2 px-3 border border-border rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">All Statuses</option>
          {filterOptions.statuses.map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>

        <Button variant="outline" onClick={resetFilters} className="text-gray-600 border-gray-200 hover:bg-gray-50 flex items-center gap-2">
          <RotateCcw className="h-4 w-4" />
          Reset
        </Button>
        
        <Button variant="outline" onClick={onExport} className="text-gray-600 border-gray-200 hover:bg-gray-50 flex items-center gap-2 hidden sm:flex">
          <Download className="h-4 w-4" />
          Export
        </Button>
      </div>
    </div>
  );
};

export default EmployeeToolbar;
