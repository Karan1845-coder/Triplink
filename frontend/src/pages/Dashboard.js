import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { 
  UserGroupIcon, 
  ChatBubbleLeftRightIcon, 
  HeartIcon,
  SparklesIcon 
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  const { API_URL } = useAuth();
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    connections: 0,
    pendingRequests: 0,
    messages: 0
  });

  useEffect(() => {
    fetchRecommendations();
    fetchStats();
  }, []);

  const fetchRecommendations = async () => {
    try {
      const response = await axios.get(`${API_URL}/matches/recommendations`);
      setRecommendations(response.data.slice(0, 6));
    } catch (error) {
      console.error('Failed to fetch recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const [requests, connections] = await Promise.all([
        axios.get(`${API_URL}/requests/received`),
        axios.get(`${API_URL}/requests/accepted`)
      ]);
      setStats({
        connections: connections.data.length,
        pendingRequests: requests.data.length,
        messages: 0 // Will be updated with chat API
      });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome Back! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Discover your next travel companion
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            icon={UserGroupIcon}
            label="Connections"
            value={stats.connections}
            color="blue"
            link="/requests"
          />
          <StatCard
            icon={HeartIcon}
            label="Pending Requests"
            value={stats.pendingRequests}
            color="pink"
            link="/requests"
          />
          <StatCard
            icon={ChatBubbleLeftRightIcon}
            label="Messages"
            value={stats.messages}
            color="purple"
            link="/chat"
          />
        </div>

        {/* AI Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <SparklesIcon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                AI Recommendations
              </h2>
            </div>
            <Link 
              to="/matches"
              className="text-primary-600 dark:text-primary-400 hover:text-primary-700 font-medium"
            >
              View All
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="glass dark:glass-dark rounded-xl p-6 animate-pulse">
                  <div className="h-32 bg-gray-300 dark:bg-gray-700 rounded-lg mb-4"></div>
                  <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
                  <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((match, index) => (
                <UserCard key={index} match={match} />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, color, link }) => {
  const colors = {
    blue: 'from-blue-500 to-blue-600',
    pink: 'from-pink-500 to-pink-600',
    purple: 'from-purple-500 to-purple-600'
  };

  return (
    <Link to={link}>
      <motion.div
        whileHover={{ scale: 1.02, y: -5 }}
        className="glass dark:glass-dark rounded-xl p-6 cursor-pointer"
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
    </Link>
  );
};

const UserCard = ({ match }) => {
  const { user, score } = match;

  return (
    <motion.div
      whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
      className="glass dark:glass-dark rounded-xl overflow-hidden"
    >
      <Link to={`/profile/${user._id}`}>
        <div className="relative h-48 bg-gradient-to-br from-primary-400 to-purple-500">
          <img
            src={user.avatar || 'https://via.placeholder.com/300'}
            alt={user.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-white dark:bg-gray-900 px-3 py-1 rounded-full">
            <span className="text-sm font-bold text-primary-600 dark:text-primary-400">
              {score}% Match
            </span>
          </div>
        </div>
        
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {user.name}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
            {user.bio || 'No bio available'}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {user.interests?.slice(0, 3).map((interest, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs rounded-full"
              >
                {interest}
              </span>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-2 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-medium"
          >
            View Profile
          </motion.button>
        </div>
      </Link>
    </motion.div>
  );
};

export default Dashboard;