import React, { useState, useEffect, useCallback } from 'react';
import { Users, UserCheck, UserPlus, Building2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';

// Dependencies and Data Mock
import {
  activityTimelineData,
  announcementsData
} from '@/mocks/dashboardData';

// Services
import { fetchDashboardStats, fetchRecentJoiners } from '../../services/dashboardService';

// Components
import DashboardHeader from './components/DashboardHeader';
import StatCard from './components/StatCard';
import EmployeeGrowthChart from './components/EmployeeGrowthChart';
import DepartmentChart from './components/DepartmentChart';
import StatusChart from './components/StatusChart';
import RecentJoiners from './components/RecentJoiners';
import QuickActions from './components/QuickActions';
import ActivityTimeline from './components/ActivityTimeline';
import Announcements from './components/Announcements';
import DashboardSkeleton from './components/DashboardSkeleton';
import EmptyState from '@/components/common/EmptyState';

const DEPT_COLORS = {
  'Engineering': '#3B82F6',
  'Sales': '#10B981',
  'Marketing': '#F59E0B',
  'HR': '#8B5CF6',
  'Finance': '#EC4899',
  'Operations': '#64748B'
};

const STATUS_COLORS = {
  'Active': '#10B981',
  'Probation': '#F59E0B',
  'On Leave': '#3B82F6',
  'Inactive': '#EF4444'
};

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const [dashboardData, setDashboardData] = useState({
    kpis: null,
    growth: [],
    departments: [],
    status: [],
    joiners: []
  });

  const loadDashboardData = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      setError(null);

      const [stats, joinersData] = await Promise.all([
        fetchDashboardStats(),
        fetchRecentJoiners()
      ]);

      // Data Transformation

      // KPIs
      const activeCount = stats.statusCounts?.['Active'] || 0;
      const deptCount = Object.keys(stats.departmentCounts || {}).length;

      const kpis = {
        totalEmployees: { value: stats.totalEmployees, label: "Total Employees", change: "+12.5%", trend: "up" },
        activeEmployees: { value: activeCount, label: "Active Employees", change: "+8.2%", trend: "up" },
        newThisMonth: { value: stats.joinedThisMonth, label: "New This Month", change: "+24.0%", trend: "up" },
        departments: { value: deptCount, label: "Departments", change: "0.0%", trend: "neutral" }
      };

      console.log("!!!!!!!!! joinersData", { joinersData })
      // Growth Chart
      const growth = (stats.monthlyJoined || []).map(item => ({
        month: item.name,
        employees: item.value
      }));

      // Departments Chart (Map standard colors, fallback to grey)
      const departments = Object.entries(stats.departmentCounts || {}).map(([name, value]) => ({
        name,
        value,
        color: DEPT_COLORS[name] || '#94A3B8'
      }));

      // Status Chart
      const status = Object.entries(stats.statusCounts || {}).map(([name, count]) => ({
        name,
        count,
        fill: STATUS_COLORS[name] || '#94A3B8'
      }));

      // Recent Joiners
      const joiners = (joinersData || []).map(emp => ({
        id: emp._id,
        name: emp.name,
        department: emp.department,
        designation: emp.designation,
        joiningDate: emp.joiningDate ? format(new Date(emp.joiningDate), 'MMM dd, yyyy') : 'N/A',
        status: emp.status,
        avatar: emp.name?.charAt(0) || ''
      }));

      setDashboardData({ kpis, growth, departments, status, joiners });
    } catch (err) {
      console.error(err);
      setError('Failed to load dashboard data. Please try again later.');
    } finally {
      if (!isRefresh) {
        // Slight synthetic delay to prevent layout thrashing on fast connections
        setTimeout(() => setLoading(false), 800);
      }
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const handleRefresh = () => {
    loadDashboardData(true);
  };

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error) {
    return (
      <div className="pt-12">
        <EmptyState
          icon={AlertCircle}
          title="Couldn't load dashboard"
          description={error}
          action={
            <button
              onClick={() => { setLoading(true); loadDashboardData(); }}
              className="text-primary hover:underline text-sm font-medium"
            >
              Try Again
            </button>
          }
        />
      </div>
    );
  }

  const { kpis, growth, departments, status, joiners } = dashboardData;

  return (
    <div className="space-y-6 pb-12 w-full mx-auto">
      <DashboardHeader onRefresh={handleRefresh} isRefreshing={refreshing} />

      <AnimatePresence mode="wait">
        {!refreshing && (
          <motion.div
            key="dashboard-content"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, filter: 'blur(4px)' }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Section: KPIs */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <StatCard
                title={kpis.totalEmployees.label} re
                value={kpis.totalEmployees.value}
                change={kpis.totalEmployees.change}
                trend={kpis.totalEmployees.trend}
                icon={Users}
                delay={0.1}
              />
              <StatCard
                title={kpis.activeEmployees.label}
                value={kpis.activeEmployees.value}
                change={kpis.activeEmployees.change}
                trend={kpis.activeEmployees.trend}
                icon={UserCheck}
                delay={0.2}
              />
              <StatCard
                title={kpis.newThisMonth.label}
                value={kpis.newThisMonth.value}
                change={kpis.newThisMonth.change}
                trend={kpis.newThisMonth.trend}
                icon={UserPlus}
                delay={0.3}
              />
              <StatCard
                title={kpis.departments.label}
                value={kpis.departments.value}
                change={kpis.departments.change}
                trend={kpis.departments.trend}
                icon={Building2}
                delay={0.4}
              />
            </div>

            {/* Section: Charts */}
            <div className="grid gap-4 md:grid-cols-6 lg:grid-cols-6">
              <div className="md:col-span-6 lg:col-span-4 min-h-[400px] lg:h-[620px]">
                <EmployeeGrowthChart data={growth} />
              </div>
              <div className="md:col-span-6 lg:col-span-2 flex flex-col gap-4 lg:h-[620px]">
                <div className="flex-1 w-full min-h-[300px]">
                  <DepartmentChart data={departments} />
                </div>
                <div className="flex-1 w-full min-h-[300px]">
                  <StatusChart data={status} />
                </div>
              </div>
            </div>

            {/* Section: Bottom Row Details */}
            <div className="grid gap-4 md:grid-cols-12 lg:grid-cols-12">
              <div className="md:col-span-4 lg:col-span-4 h-full">
                <RecentJoiners data={joiners} />
              </div>

              <div className="md:col-span-4 lg:col-span-4 h-full flex flex-col gap-4">
                <div className="flex-1">
                  {/* Static UI - Mock Data Preserved */}
                  <ActivityTimeline data={activityTimelineData} />
                </div>
              </div>

              <div className="md:col-span-4 lg:col-span-4 h-full flex flex-col gap-4">
                <div className="flex-1">
                  {/* Static UI - Mock Data Preserved */}
                  <Announcements data={announcementsData} />
                </div>
                <div className="h-[220px]">
                  <QuickActions />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
