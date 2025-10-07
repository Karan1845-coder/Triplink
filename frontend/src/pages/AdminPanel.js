import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { 
  UsersIcon, 
  ChatBubbleLeftRightIcon, 
  ExclamationTriangleIcon,
  FlagIcon 
} from '@heroicons/react/24/outline';

const AdminPanel = () => {
  const { API_URL } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, usersRes, reportsRes, alertsRes] = await Promise.all([
        axios.get(`${API_URL}/admin/stats`),
        axios.get(`${API_URL}/admin/users?limit=10`),
        axios.get(`${API_URL}/admin/reports?limit=10`),
        axios.get(`${API_URL}/admin/alerts?limit=10`)
      ]);
      
      setStats(statsRes.data);
      setUsers(usersRes.data.users);
      setReports(reportsRes.data.reports);
      setAlerts(alertsRes.data.alerts);
    } catch (error) {
      console.error('Failed to fetch admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeactivateUser = async (userId) => {
    try {
      await axios.put(`${API_URL}/admin/users/${userId}/deactivate`);
      fetchData();
    } catch (error) {
      console.error('Failed to deactivate user:', error);
    }
  };

  const handleResolveReport = async (reportId) => {
    try {
      await axios.put(`${API_URL}/admin/reports/${reportId}`, {
        status: 'resolved',
        actionTaken: 'Reviewed and resolved'
      });
      fetchData();
    } catch (error) {
      console.error('Failed to resolve report:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          Admin Dashboard
        </h1>

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <StatCard icon={UsersIcon} label="Total Users" value={stats.totalUsers} color="blue" />
            <StatCard icon={UsersIcon} label="Active Users" value={stats.activeUsers} color="green" />
            <StatCard icon={ChatBubbleLeftRightIcon} label="Total Chats" value={stats.totalChats} color="purple" />
            <StatCard icon={ExclamationTriangleIcon} label="Active Alerts" value={stats.activeAlerts} color="red" />
          </div>
        )}

        {/* Tabs */}
        <div className="flex space-x-4 mb-8">
          {['overview', 'users', 'reports', 'alerts'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg font-semibold capitalize ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-primary-600 to-purple-600 text-white'
                  : 'glass dark:glass-dark text-gray-700 dark:text-gray-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-primary-600"></div>
          </div>
        ) : (
          <div>
            {activeTab === 'users' && (
              <div className="glass dark:glass-dark rounded-xl p-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Users</h2>
                <div className="space-y-4">
                  {users.map((user) => (
                    <div key={user._id} className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <img
                          src={user.avatar || 'https://via.placeholder.com/40'}
                          alt={user.name}
                          className="w-12 h-12 rounded-full"
                        />
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{user.name}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeactivateUser(user._id)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold"
                      >
                        Deactivate
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reports' && (
              <div className="glass dark:glass-dark rounded-xl p-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Reports</h2>
                <div className="space-y-4">
                  {reports.map((report) => (
                    <div key={report._id} className="p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {report.reporter?.name} reported {report.reportedUser?.name}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            Reason: {report.reason}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          report.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          report.status === 'resolved' ? 'bg-green-100 text-green-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {report.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                        {report.description}
                      </p>
                      {report.status === 'pending' && (
                        <button
                          onClick={() => handleResolveReport(report._id)}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold"
                        >
                          Mark as Resolved
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'alerts' && (
              <div className="glass dark:glass-dark rounded-xl p-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Safety Alerts</h2>
                <div className="space-y-4">
                  {alerts.map((alert) => (
                    <div key={alert._id} className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                      <div className="flex items-start space-x-3">
                        <ExclamationTriangleIcon className="h-6 w-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-1" />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            SOS Alert from {alert.user?.name}
                          </h3>
                          <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                            {alert.message}
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                            {new Date(alert.createdAt).toLocaleString()}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          alert.priority === 'critical' ? 'bg-red-600 text-white' :
                          alert.priority === 'high' ? 'bg-orange-500 text-white' :
                          'bg-yellow-500 text-white'
                        }`}>
                          {alert.priority}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, color }) => {
  const colors = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
    red: 'from-red-500 to-red-600'
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass dark:glass-dark rounded-xl p-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-1">
            {label}
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {value}
          </p>
        </div>
        <div className={`p-4 bg-gradient-to-br ${colors[color]} rounded-lg`}>
          <Icon className="h-8 w-8 text-white" />
        </div>
      </div>
    </motion.div>
  );
};

export default AdminPanel;