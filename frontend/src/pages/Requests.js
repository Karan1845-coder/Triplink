import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';
import { CheckIcon, XMarkIcon, ClockIcon } from '@heroicons/react/24/outline';

const Requests = () => {
  const { API_URL } = useAuth();
  const [activeTab, setActiveTab] = useState('received');
  const [requests, setRequests] = useState({
    received: [],
    sent: [],
    accepted: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const [received, sent, accepted] = await Promise.all([
        axios.get(`${API_URL}/requests/received`),
        axios.get(`${API_URL}/requests/sent`),
        axios.get(`${API_URL}/requests/accepted`)
      ]);
      setRequests({
        received: received.data,
        sent: sent.data,
        accepted: accepted.data
      });
    } catch (error) {
      console.error('Failed to fetch requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (id) => {
    try {
      await axios.put(`${API_URL}/requests/${id}/accept`);
      toast.success('Request accepted!');
      fetchRequests();
    } catch (error) {
      toast.error('Failed to accept request');
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.put(`${API_URL}/requests/${id}/reject`);
      toast.success('Request rejected');
      fetchRequests();
    } catch (error) {
      toast.error('Failed to reject request');
    }
  };

  const tabs = [
    { id: 'received', label: 'Received', count: requests.received.length },
    { id: 'sent', label: 'Sent', count: requests.sent.length },
    { id: 'accepted', label: 'Connections', count: requests.accepted.length }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          Connection Requests
        </h1>

        {/* Tabs */}
        <div className="flex space-x-4 mb-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-primary-600 to-purple-600 text-white'
                  : 'glass dark:glass-dark text-gray-700 dark:text-gray-300'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-primary-600"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {activeTab === 'received' && requests.received.map((request) => (
              <ReceivedRequestCard
                key={request._id}
                request={request}
                onAccept={handleAccept}
                onReject={handleReject}
              />
            ))}
            
            {activeTab === 'sent' && requests.sent.map((request) => (
              <SentRequestCard key={request._id} request={request} />
            ))}
            
            {activeTab === 'accepted' && requests.accepted.map((request) => (
              <ConnectionCard key={request._id} request={request} />
            ))}

            {requests[activeTab].length === 0 && (
              <div className="text-center py-12 glass dark:glass-dark rounded-xl">
                <p className="text-gray-600 dark:text-gray-400">
                  No {activeTab} requests yet
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const ReceivedRequestCard = ({ request, onAccept, onReject }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass dark:glass-dark rounded-xl p-6"
  >
    <div className="flex flex-col md:flex-row md:items-center gap-4">
      <Link to={`/profile/${request.sender._id}`} className="flex items-center space-x-4 flex-1">
        <img
          src={request.sender.avatar || 'https://via.placeholder.com/64'}
          alt={request.sender.name}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            {request.sender.name}
          </h3>
          {request.message && (
            <p className="text-gray-600 dark:text-gray-400 mt-1">{request.message}</p>
          )}
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
            <span className="bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full">
              {request.matchScore}% Match
            </span>
            <span>{new Date(request.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      </Link>
      
      <div className="flex gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onAccept(request._id)}
          className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold"
        >
          <CheckIcon className="h-5 w-5" />
          <span>Accept</span>
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onReject(request._id)}
          className="flex items-center space-x-2 px-6 py-3 bg-red-600 text-white rounded-lg font-semibold"
        >
          <XMarkIcon className="h-5 w-5" />
          <span>Reject</span>
        </motion.button>
      </div>
    </div>
  </motion.div>
);

const SentRequestCard = ({ request }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass dark:glass-dark rounded-xl p-6"
  >
    <Link to={`/profile/${request.receiver._id}`} className="flex items-center space-x-4">
      <img
        src={request.receiver.avatar || 'https://via.placeholder.com/64'}
        alt={request.receiver.name}
        className="w-16 h-16 rounded-full object-cover"
      />
      <div className="flex-1">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          {request.receiver.name}
        </h3>
        <div className="flex items-center gap-3 mt-2 text-sm">
          <span className="flex items-center gap-1 text-yellow-600 dark:text-yellow-400">
            <ClockIcon className="h-4 w-4" />
            Pending
          </span>
          <span className="text-gray-500 dark:text-gray-400">
            {new Date(request.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </Link>
  </motion.div>
);

const ConnectionCard = ({ request }) => {
  const connection = request.sender._id !== request.receiver._id ? 
    (request.sender._id ? request.receiver : request.sender) : request.receiver;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass dark:glass-dark rounded-xl p-6"
    >
      <div className="flex flex-col md:flex-row md:items-center gap-4">
        <Link to={`/profile/${connection._id}`} className="flex items-center space-x-4 flex-1">
          <img
            src={connection.avatar || 'https://via.placeholder.com/64'}
            alt={connection.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {connection.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Connected on {new Date(request.updatedAt).toLocaleDateString()}
            </p>
          </div>
        </Link>
        
        <Link to={`/chat`}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-semibold"
          >
            Message
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
};

export default Requests;