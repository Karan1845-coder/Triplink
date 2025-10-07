import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';
import { 
  MapPinIcon, 
  GlobeAltIcon, 
  ChatBubbleLeftRightIcon,
  PaperAirplaneIcon 
} from '@heroicons/react/24/outline';

const Profile = () => {
  const { id } = useParams();
  const { user: currentUser, API_URL } = useAuth();
  const [user, setUser] = useState(null);
  const [matchScore, setMatchScore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requestMessage, setRequestMessage] = useState('');
  const [showMessageModal, setShowMessageModal] = useState(false);

  useEffect(() => {
    fetchUserProfile();
    if (id !== currentUser?.id) {
      fetchMatchScore();
    }
  }, [id]);

  const fetchUserProfile = async () => {
    try {
      const response = await axios.get(`${API_URL}/users/${id}`);
      setUser(response.data);
    } catch (error) {
      console.error('Failed to fetch user:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMatchScore = async () => {
    try {
      const response = await axios.get(`${API_URL}/matches/score/${id}`);
      setMatchScore(response.data);
    } catch (error) {
      console.error('Failed to fetch match score:', error);
    }
  };

  const handleSendRequest = async () => {
    try {
      await axios.post(`${API_URL}/requests`, {
        receiverId: id,
        message: requestMessage
      });
      toast.success('Connection request sent!');
      setShowMessageModal(false);
      setRequestMessage('');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send request');
    }
  };

  const handleStartChat = async () => {
    try {
      const response = await axios.post(`${API_URL}/chat/create`, { userId: id });
      window.location.href = `/chat/${response.data._id}`;
    } catch (error) {
      toast.error('Failed to start chat');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass dark:glass-dark rounded-2xl overflow-hidden mb-8"
        >
          <div className="relative h-64 bg-gradient-to-br from-primary-400 via-purple-500 to-pink-500">
            {matchScore && (
              <div className="absolute top-6 right-6 glass dark:glass-dark px-6 py-3 rounded-full">
                <span className="text-2xl font-bold text-white">
                  {matchScore.score}% Match
                </span>
              </div>
            )}
          </div>

          <div className="relative px-8 pb-8">
            <div className="flex flex-col md:flex-row md:items-end md:space-x-6">
              <div className="-mt-16 mb-4 md:mb-0">
                <img
                  src={user?.avatar || 'https://via.placeholder.com/150'}
                  alt={user?.name}
                  className="w-32 h-32 rounded-2xl border-4 border-white dark:border-gray-800 object-cover shadow-xl"
                />
              </div>

              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {user?.name}
                </h1>
                <div className="flex flex-wrap gap-4 text-gray-600 dark:text-gray-400">
                  {user?.location?.city && (
                    <div className="flex items-center space-x-1">
                      <MapPinIcon className="h-5 w-5" />
                      <span>{user.location.city}, {user.location.country}</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-1">
                    <GlobeAltIcon className="h-5 w-5" />
                    <span className="capitalize">{user?.travelStyle}</span>
                  </div>
                </div>
              </div>

              {id !== currentUser?.id && (
                <div className="flex gap-3 mt-4 md:mt-0">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowMessageModal(true)}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-semibold"
                  >
                    <PaperAirplaneIcon className="h-5 w-5" />
                    <span>Send Request</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleStartChat}
                    className="flex items-center space-x-2 px-6 py-3 glass dark:glass-dark rounded-lg font-semibold"
                  >
                    <ChatBubbleLeftRightIcon className="h-5 w-5" />
                    <span>Chat</span>
                  </motion.button>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-6">
            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass dark:glass-dark rounded-xl p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                About
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {user?.bio || 'No bio available'}
              </p>
            </motion.div>

            {/* Interests */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass dark:glass-dark rounded-xl p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Interests
              </h2>
              <div className="flex flex-wrap gap-2">
                {user?.interests?.map((interest, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full font-medium"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Match Breakdown */}
            {matchScore && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass dark:glass-dark rounded-xl p-6"
              >
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Compatibility Breakdown
                </h2>
                <div className="space-y-4">
                  <ProgressBar label="Travel Style" value={matchScore.breakdown.travelStyle} max={30} />
                  <ProgressBar label="Interests" value={matchScore.breakdown.interests} max={25} />
                  <ProgressBar label="Destinations" value={matchScore.breakdown.destinations} max={20} />
                  <ProgressBar label="Languages" value={matchScore.breakdown.languages} max={15} />
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Destinations */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass dark:glass-dark rounded-xl p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Dream Destinations
              </h2>
              <div className="space-y-2">
                {user?.preferredDestinations?.map((dest, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-2 text-gray-600 dark:text-gray-400"
                  >
                    <MapPinIcon className="h-5 w-5 text-primary-600" />
                    <span>{dest}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass dark:glass-dark rounded-xl p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Languages
              </h2>
              <div className="flex flex-wrap gap-2">
                {user?.languages?.map((lang, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Message Modal */}
      {showMessageModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass dark:glass-dark rounded-2xl p-8 max-w-md w-full"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Send Connection Request
            </h3>
            <textarea
              value={requestMessage}
              onChange={(e) => setRequestMessage(e.target.value)}
              placeholder="Write a message (optional)..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white mb-4"
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowMessageModal(false)}
                className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleSendRequest}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-semibold"
              >
                Send
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

const ProgressBar = ({ label, value, max }) => {
  const percentage = (value / max) * 100;

  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
        <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
          {value}/{max}
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          className="bg-gradient-to-r from-primary-600 to-purple-600 h-2 rounded-full"
        />
      </div>
    </div>
  );
};

export default Profile;