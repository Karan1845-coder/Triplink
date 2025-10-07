import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { SparklesIcon } from '@heroicons/react/24/outline';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const Matches = () => {
  const { API_URL } = useAuth();
  const [recommendations, setRecommendations] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [matchesRes, analyticsRes] = await Promise.all([
        axios.get(`${API_URL}/matches/recommendations`),
        axios.get(`${API_URL}/matches/analytics`)
      ]);
      setRecommendations(matchesRes.data);
      setAnalytics(analyticsRes.data);
    } catch (error) {
      console.error('Failed to fetch matches:', error);
    } finally {
      setLoading(false);
    }
  };

  const travelStyleData = analytics ? {
    labels: Object.keys(analytics.travelStyleDistribution),
    datasets: [{
      data: Object.values(analytics.travelStyleDistribution),
      backgroundColor: [
        '#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#ef4444'
      ]
    }]
  } : null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center space-x-3 mb-8">
          <SparklesIcon className="h-10 w-10 text-primary-600 dark:text-primary-400" />
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            AI Match Recommendations
          </h1>
        </div>

        {/* Analytics */}
        {analytics && (
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass dark:glass-dark rounded-xl p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Travel Style Distribution
              </h2>
              {travelStyleData && <Doughnut data={travelStyleData} />}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass dark:glass-dark rounded-xl p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Connection Stats
              </h2>
              <div className="space-y-4">
                <StatRow label="Total Connections" value={analytics.totalConnections} />
                <StatRow label="Top Interest" value={Object.keys(analytics.interestDistribution)[0] || 'N/A'} />
                <StatRow label="Countries" value={Object.keys(analytics.locationDistribution).length} />
              </div>
            </motion.div>
          </div>
        )}

        {/* Recommendations Grid */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-primary-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.map((match, index) => (
              <MatchCard key={index} match={match} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const MatchCard = ({ match }) => {
  const { user, score } = match;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
      className="glass dark:glass-dark rounded-xl overflow-hidden"
    >
      <div className="relative h-48 bg-gradient-to-br from-primary-400 to-purple-500">
        <img
          src={user.avatar || 'https://via.placeholder.com/300'}
          alt={user.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-white dark:bg-gray-900 px-4 py-2 rounded-full">
          <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
            {score}%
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

        <Link to={`/profile/${user._id}`}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-semibold"
          >
            View Profile
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
};

const StatRow = ({ label, value }) => (
  <div className="flex justify-between items-center">
    <span className="text-gray-600 dark:text-gray-400">{label}</span>
    <span className="text-xl font-bold text-gray-900 dark:text-white">{value}</span>
  </div>
);

export default Matches;