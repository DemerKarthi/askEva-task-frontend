import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';
import { Button } from '@/components/common/Button';

const DeleteDialog = ({ isOpen, onClose, onConfirm, employeeName }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative bg-white rounded-2xl shadow-xl w-full max-w-sm flex flex-col overflow-hidden z-10"
          >
            <div className="p-6 text-center sm:text-left flex flex-col sm:flex-row gap-4 items-center sm:items-start">
              <div className="mx-auto shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left flex-1">
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                  Delete Employee
                </h3>
                <div className="mt-2 text-sm text-gray-500">
                  <p>Are you sure you want to delete <strong className="text-gray-700">{employeeName}</strong>? This action cannot be undone.</p>
                </div>
              </div>
              <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-500">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse gap-2">
              <Button onClick={onConfirm} className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white border-transparent">
                Delete
              </Button>
              <Button variant="outline" onClick={onClose} className="w-full sm:w-auto mt-2 sm:mt-0 bg-white">
                Cancel
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DeleteDialog;
