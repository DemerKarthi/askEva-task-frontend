import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useEmployees } from './hooks/useEmployees';

// Components
import EmployeeToolbar from './components/EmployeeToolbar';
import EmployeeTable from './components/EmployeeTable';
import EmployeeDrawer from './components/EmployeeDrawer';
import EmployeeDialog from './components/EmployeeDialog';
import DeleteDialog from './components/DeleteDialog';
import DashboardSkeleton from '../dashboard/components/DashboardSkeleton';
import EmptyState from '@/components/common/EmptyState';
import { AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Employees = () => {
  const {
    employees,
    totalEmployees,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    pagination,
    setPagination,
    sorting,
    setSorting,
    filterOptions,
    resetFilters,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    loading,
    error,
    refreshData,
    exportFilteredEmployees
  } = useEmployees();

  // Modals state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  
  // Selection state
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  // Handlers
  const handleRowClick = (employee) => {
    setSelectedEmployee(employee);
    setDrawerOpen(true);
  };

  const handleCreate = () => {
    setSelectedEmployee(null);
    setDialogOpen(true);
  };

  const handleEdit = (employee) => {
    setSelectedEmployee(employee);
    setDialogOpen(true);
  };

  const handleDeletePrompt = (employee) => {
    setSelectedEmployee(employee);
    setDeleteOpen(true);
  };

  const handleSave = (employeeData) => {
    if (selectedEmployee) {
      updateEmployee(selectedEmployee.id, employeeData);
    } else {
      addEmployee(employeeData);
    }
  };

  const handleConfirmDelete = () => {
    if (selectedEmployee) {
      deleteEmployee(selectedEmployee.id);
      setDeleteOpen(false);
      setDrawerOpen(false);
      setSelectedEmployee(null);
    }
  };

  return (
    <div className="flex flex-col h-full space-y-6 pb-12 w-full mx-auto">
      {/* Top Section */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Employees</h1>
          <p className="text-sm text-gray-500 font-medium">
            Manage your team members and their account permissions here.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-sm font-semibold">
            {totalEmployees} Total
          </div>
          <Button onClick={handleCreate} className="flex-1 sm:flex-none flex items-center justify-center gap-2">
            <Plus className="h-4 w-4" />
            Add Employee
          </Button>
        </div>
      </motion.div>

      {/* Main Content Area */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-col bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden"
      >
        <EmployeeToolbar 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filters={filters}
          setFilters={setFilters}
          filterOptions={filterOptions}
          resetFilters={resetFilters}
          onExport={exportFilteredEmployees}
        />
        
        <div className="p-4 bg-gray-50/50">
          {error ? (
            <div className="py-12">
              <EmptyState 
                icon={AlertCircle} 
                title="Couldn't load employees" 
                description={error} 
                action={
                  <button 
                    onClick={refreshData}
                    className="text-primary hover:underline text-sm font-medium"
                  >
                    Try Again
                  </button>
                } 
              />
            </div>
          ) : loading ? (
            <div className="bg-white rounded-lg border border-gray-100 p-4 shadow-sm animate-pulse w-full">
              <div className="h-4 bg-gray-200 rounded w-1/4 mb-6"></div>
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="h-8 w-8 bg-gray-200 rounded-full shrink-0"></div>
                    <div className="h-8 bg-gray-200 rounded flex-1"></div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <EmployeeTable 
              data={employees}
              totalRecords={totalEmployees}
              pagination={pagination}
              setPagination={setPagination}
              sorting={sorting}
              setSorting={setSorting}
              onRowClick={handleRowClick}
              onEdit={handleEdit}
              onDelete={handleDeletePrompt}
              resetFilters={resetFilters}
            />
          )}
        </div>
      </motion.div>

      {/* Portals */}
      <EmployeeDrawer 
        employee={selectedEmployee} 
        isOpen={drawerOpen} 
        onClose={() => setDrawerOpen(false)} 
      />
      
      <EmployeeDialog 
        employee={selectedEmployee}
        isOpen={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
      />

      <DeleteDialog 
        employeeName={selectedEmployee?.name}
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
      />

    </div>
  );
};

export default Employees;
