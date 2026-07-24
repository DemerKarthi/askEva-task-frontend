import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, Download, FileText, Mail, X } from 'lucide-react';
import { toast } from 'sonner';
import { createEmployee, fetchEmployees } from '@/services/employee.service';
import EmployeeDialog from '../../employees/components/EmployeeDialog';

const QuickActions = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const handleAddEmployee = async (data) => {
    try {
      await createEmployee(data);
      toast.success('Employee created successfully');
      setDialogOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error creating employee');
    }
  };

  const exportCSV = async () => {
    if (isExporting) return;
    setIsExporting(true);
    toast.loading('Generating report...');
    try {
      const { employees } = await fetchEmployees({ page: 1, limit: 1000 });
      if (!employees || employees.length === 0) throw new Error('No data');

      const headers = ['ID,Name,Email,Department,Role,Status,Joined'];
      const rows = employees.map(e => 
        `${e.id},"${e.name}","${e.email}","${e.department}","${e.role}","${e.status}","${e.joiningDate}"`
      );
      
      const csv = headers.concat(rows).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'employees_export.csv';
      link.click();
      toast.dismiss();
      toast.success('Export completed successfully');
    } catch (error) {
      toast.dismiss();
      toast.error('Failed to export data');
    } finally {
      setIsExporting(false);
    }
  };

  const actions = [
    { name: 'Add Employee', icon: UserPlus, color: 'bg-blue-50 text-blue-600 hover:bg-blue-100 border-blue-100', onClick: () => setDialogOpen(true) },
    { name: 'Export Data', icon: Download, color: 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border-emerald-100', onClick: exportCSV },
    { name: 'Reports', icon: FileText, color: 'bg-purple-50 text-purple-600 hover:bg-purple-100 border-purple-100', onClick: exportCSV },
    { name: 'Invite Team', icon: Mail, color: 'bg-orange-50 text-orange-600 hover:bg-orange-100 border-orange-100', onClick: () => setInviteOpen(true) },
  ];

  return (
    <>
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="h-full"
    >
      <Card className="h-full border-gray-200/60 shadow-sm flex flex-col">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg text-gray-800">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="grid grid-cols-2 gap-3">
            {actions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={action.onClick}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200 ${action.color}`}
                >
                  <Icon className="h-6 w-6 mb-2" />
                  <span className="text-sm font-medium">{action.name}</span>
                </motion.button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>

    <EmployeeDialog 
      isOpen={dialogOpen}
      onClose={() => setDialogOpen(false)}
      onSave={handleAddEmployee}
    />

    <AnimatePresence>
      {inviteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-sm rounded-2xl bg-surface border border-border shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Invite Employee</h3>
              <button onClick={() => setInviteOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-8 text-center text-gray-500">
              <Mail className="h-12 w-12 mx-auto text-gray-300 mb-4" />
              <p className="font-medium text-gray-900 dark:text-gray-100 text-lg">Coming soon!</p>
              <p className="text-sm mt-1">Invitation workflows will be available in Phase 5.</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
    </>
  );
};

export default QuickActions;
