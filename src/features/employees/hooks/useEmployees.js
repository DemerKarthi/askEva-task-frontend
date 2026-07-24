import { useState, useEffect, useCallback, useMemo } from 'react';
import { fetchEmployees, createEmployee as apiCreate, updateEmployee as apiUpdate, deleteEmployee as apiDelete } from '@/services/employee.service';
import { toast } from 'sonner';

export const useEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [totalEmployees, setTotalEmployees] = useState(0);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ department: '', status: '', role: '' });
  
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [sorting, setSorting] = useState([]);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const query = {
        page: pagination.pageIndex + 1,
        limit: pagination.pageSize,
        search: searchQuery,
        department: filters.department,
        status: filters.status,
        role: filters.role
      };

      if (sorting.length > 0) {
        query.sortBy = sorting[0].id;
        query.sortOrder = sorting[0].desc ? 'desc' : 'asc';
      }

      const { employees: fetchedData, pagination: meta } = await fetchEmployees(query);
      
      setEmployees(fetchedData);
      setTotalEmployees(meta?.total || fetchedData.length);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to fetch employees. Please try again later.');
    } finally {
      // Small timeout to prevent flicker on fast networks
      setTimeout(() => setLoading(false), 300);
    }
  }, [pagination.pageIndex, pagination.pageSize, searchQuery, filters.department, filters.status, filters.role, sorting]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Data mutations
  const addEmployee = async (newEmployee) => {
    try {
      await apiCreate(newEmployee);
      toast.success('Employee created successfully');
      loadData(); // Refetch
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Error creating employee');
      throw err; // throw to handle form failure UI if necessary
    }
  };

  const updateEmployee = async (id, updatedData) => {
    try {
      await apiUpdate(id, updatedData);
      toast.success('Employee updated successfully');
      loadData();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Error updating employee');
      throw err;
    }
  };

  const deleteEmployee = async (id) => {
    try {
      await apiDelete(id);
      toast.success('Employee removed successfully');
      // Adjust pagination if deleted last item on page
      if (employees.length === 1 && pagination.pageIndex > 0) {
        setPagination(prev => ({ ...prev, pageIndex: prev.pageIndex - 1 }));
      } else {
        loadData();
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Error deleting employee');
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setFilters({ department: '', status: '', role: '' });
    setSorting([]);
    setPagination(prev => ({ ...prev, pageIndex: 0 }));
  };

  // Derive filter options based on rigid UI rules or available schema values
  const filterOptions = useMemo(() => {
    return {
      departments: ['Engineering', 'Sales', 'Marketing', 'HR', 'Finance', 'Operations'],
      roles: ['Frontend Engineer', 'Backend Engineer', 'DevOps', 'QA Engineer', 'Tech Lead', 'Account Executive', 'Sales Manager', 'SDR', 'BDR', 'Content Strategist', 'SEO Specialist', 'Marketing Manager', 'Designer', 'HR Manager', 'Recruiter', 'HR Coordinator', 'Accountant', 'Financial Analyst', 'Controller', 'Operations Manager', 'Project Manager', 'Coordinator'].sort(),
      statuses: ['Active', 'Probation', 'On Leave', 'Inactive']
    };
  }, []);

  return {
    employees,
    totalEmployees,
    loading,
    error,
    searchQuery,
    setSearchQuery: (val) => { setSearchQuery(val); setPagination(prev => ({ ...prev, pageIndex: 0 })); },
    filters,
    setFilters: (vals) => { setFilters(vals); setPagination(prev => ({ ...prev, pageIndex: 0 })); },
    pagination,
    setPagination,
    sorting,
    setSorting,
    filterOptions,
    resetFilters,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    refreshData: loadData
  };
};
