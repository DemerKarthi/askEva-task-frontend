import React from 'react';
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  getSortedRowModel,
  getPaginationRowModel,
} from '@tanstack/react-table';
import { ArrowUpDown, Mail, Phone, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import EmployeeAvatar from './EmployeeAvatar';
import EmployeeStatusBadge from './EmployeeStatusBadge';
import Pagination from './Pagination';
import EmptyState from '@/components/common/EmptyState';

const EmployeeTable = ({ data, totalRecords, pagination, setPagination, sorting, setSorting, onRowClick, onEdit, onDelete, resetFilters }) => {
  const columns = React.useMemo(() => [
    {
      accessorKey: 'name',
      header: ({ column }) => {
        return (
          <button
            className="flex items-center gap-1 font-medium hover:text-gray-900 transition-colors"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Employee
            <ArrowUpDown className="h-3.5 w-3.5 ml-1" />
          </button>
        )
      },
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <EmployeeAvatar initials={row.original.avatar} className="w-8 h-8" />
          <div className="flex flex-col">
            <span className="font-semibold text-gray-900">{row.original.name}</span>
            <span className="text-xs text-gray-500">{row.original.id}</span>
          </div>
        </div>
      ),
    },
    {
      accessorKey: 'department',
      header: 'Department / Role',
      cell: ({ row }) => (
        <div className="flex flex-col text-sm">
          <span className="font-medium text-gray-900">{row.original.department}</span>
          <span className="text-gray-500">{row.original.role}</span>
        </div>
      )
    },
    {
      accessorKey: 'contact',
      header: 'Contact',
      cell: ({ row }) => (
        <div className="flex flex-col gap-1 text-sm text-gray-500">
          <div className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5"/> {row.original.email}</div>
          <div className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5"/> {row.original.phone}</div>
        </div>
      )
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => <EmployeeStatusBadge status={row.original.status} />
    },
    {
      accessorKey: 'joiningDate',
      header: 'Joined',
      cell: ({ row }) => (
        <span className="text-sm text-gray-500">{row.original.joiningDate}</span>
      )
    },
    {
      id: 'actions',
      cell: ({ row }) => (
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => onEdit(row.original)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
            <Pencil className="w-4 h-4" />
          </button>
          <button onClick={() => onDelete(row.original)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ], [onEdit, onDelete]);

  const table = useReactTable({
    data,
    columns,
    pageCount: Math.ceil(totalRecords / pagination.pageSize),
    rowCount: totalRecords,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    manualPagination: true,
    manualSorting: true,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    state: {
      sorting,
      pagination,
    },
  });

  if (data.length === 0) {
    return (
      <EmptyState 
        title="No employees found" 
        description="Try adjusting your search or filters to find what you're looking for." 
        action={<button onClick={resetFilters} className="text-sm text-primary hover:underline font-medium mt-4">Reset all filters</button>}
      />
    );
  }

  return (
    <div className="flex flex-col bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-500">
          <thead className="text-xs text-gray-700 bg-gray-50 uppercase border-b border-gray-200">
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id} className="px-6 py-3 font-semibold tracking-wider whitespace-nowrap">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map(row => (
              <tr 
                key={row.id} 
                onClick={() => onRowClick(row.original)}
                className="bg-white border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id} className="px-6 py-4 whitespace-nowrap">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination table={table} />
    </div>
  );
};

export default EmployeeTable;
