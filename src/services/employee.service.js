import api from './api';
import { format } from 'date-fns';

const DEP_MAP_TO_DB = {
  'Engineering': 'Development',
  'Operations': 'DevOps'
};

const DEP_MAP_TO_UI = {
  'Development': 'Engineering',
  'DevOps': 'Operations'
};

const STATUS_MAP_TO_DB = {
  'Active': 'Active',
  'Probation': 'Notice Period',
  'On Leave': 'Inactive',
  'Inactive': 'Resigned'
};

const STATUS_MAP_TO_UI = {
  'Active': 'Active',
  'Notice Period': 'Probation',
  'Inactive': 'On Leave',
  'Resigned': 'Inactive'
};

const mapToUI = (data) => {
  const parts = data.name ? data.name.split(' ') : ['Unknown'];
  const firstName = parts[0];
  const lastName = parts.length > 1 ? parts.slice(1).join(' ') : '';
  
  return {
    ...data,
    id: data._id,
    firstName,
    lastName,
    name: data.name,
    avatar: `${firstName.charAt(0)}${lastName ? lastName.charAt(0) : ''}`.toUpperCase(),
    department: DEP_MAP_TO_UI[data.department] || data.department,
    role: data.designation,
    status: STATUS_MAP_TO_UI[data.status] || data.status,
    joiningDate: data.joiningDate ? format(new Date(data.joiningDate), 'yyyy-MM-dd') : ''
  };
};

const mapToDB = (data) => {
  return {
    ...data,
    name: `${data.firstName || ''} ${data.lastName || ''}`.trim(),
    department: DEP_MAP_TO_DB[data.department] || data.department,
    designation: data.role,
    status: STATUS_MAP_TO_DB[data.status] || data.status
  };
};

export const fetchEmployees = async (query = {}) => {
  // Construct API params
  const params = new URLSearchParams();
  if (query.page !== undefined && query.page !== null) params.append('page', query.page);
  if (query.limit !== undefined && query.limit !== null) params.append('limit', query.limit);
  if (query.search) params.append('search', query.search);
  
  if (query.department) {
    params.append('department', DEP_MAP_TO_DB[query.department] || query.department);
  }
  if (query.status) {
    params.append('status', STATUS_MAP_TO_DB[query.status] || query.status);
  }
  if (query.sortBy) {
    params.append('sortBy', query.sortBy === 'role' ? 'designation' : query.sortBy);
  }
  if (query.sortOrder) {
    params.append('sortOrder', query.sortOrder);
  }

  const response = await api.get(`/employees?${params.toString()}`);
  let employees = response.data.data.map(mapToUI);

  // Client-side fallback for filtering 'role' since backend lacks it natively
  if (query.role) {
    employees = employees.filter(emp => emp.role === query.role);
  }

  return {
    employees,
    pagination: response.data.pagination
  };
};

export const createEmployee = async (data) => {
  const payload = mapToDB(data);
  const response = await api.post('/employees', payload);
  return mapToUI(response.data.data);
};

export const updateEmployee = async (id, data) => {
  const payload = mapToDB(data);
  const response = await api.put(`/employees/${id}`, payload);
  return mapToUI(response.data.data);
};

export const deleteEmployee = async (id) => {
  const response = await api.delete(`/employees/${id}`);
  return response.data;
};
