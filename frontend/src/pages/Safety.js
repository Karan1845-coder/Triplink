import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';
import { 
  ShieldCheckIcon, 
  ExclamationTriangleIcon, 
  MapPinIcon,
  PhoneIcon,
  FlagIcon
} from '@heroicons/react/24/outline';

const Safety = () => {
  const { API_URL } = useAuth();
  const { socket } = useSocket();
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [newContact, setNewContact] = useState({ name: '', phone: '', email: '' });
  const [sosMessage, setSosMessage] = useState('');
  const [location, setLocation] = useState(null);

  useEffect(() => {
    fetchEmergencyContacts();
    getCurrentLocation();
  }, []);

  const fetchEmergencyContacts = async () => {
    try {
      const response = await axios.get(`${API_URL}/users/me`);
      setEmergencyContacts(response.data.safetySettings?.emergencyContacts || []);
    } catch (error) {
      console.error('Failed to fetch emergency contacts:', error);
    }
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => console.error('Location error:', error)
      );
    }
  };

  const handleSOS = async () => {
    if (!sosMessage.trim()) {
      toast.error('Please enter an SOS message');
      return;
    }

    try {
      await axios.post(`${API_URL}/safety/sos`, {
        message: sosMessage,
        location: location ? {
          coordinates: location,
          address: 'Current Location'
        } : null
      });

      socket?.emit('sos_alert', {
        message: sosMessage,
        location
      });

      toast.success('SOS alert sent!');
      setSosMessage('');
    } catch (error) {
      toast.error('Failed to send SOS alert');
    }
  };

  const addEmergencyContact = async () => {
    if (!newContact.name || !newContact.phone) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      const updated = [...emergencyContacts, newContact];
      await axios.put(`${API_URL}/safety/emergency-contacts`, {
        emergencyContacts: updated
      });
      setEmergencyContacts(updated);
      setNewContact({ name: '', phone: '', email: '' });
      toast.success('Emergency contact added');
    } catch (error) {
      toast.error('Failed to add emergency contact');
    }
  };

  const shareLocation = async () => {
    if (!location) {
      toast.error('Location not available');
      return;
    }

    try {
      await axios.post(`${API_URL}/safety/share-location`, { location });
      toast.success('Location shared with emergency contacts');
    } catch (error) {
      toast.error('Failed to share location');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center space-x-3 mb-8">
          <ShieldCheckIcon className="h-10 w-10 text-green-600" />
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Safety Center
          </h1>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* SOS Alert */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass dark:glass-dark rounded-xl p-6"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-lg">
                <ExclamationTriangleIcon className="h-8 w-8 text-red-600 dark:text-red-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Emergency SOS
              </h2>
            </div>

            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Send an immediate alert to your emergency contacts and our support team
            </p>

            <textarea
              value={sosMessage}
              onChange={(e) => setSosMessage(e.target.value)}
              placeholder="Describe your emergency..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white mb-4"
            />

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSOS}
              className="w-full py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg font-bold text-lg shadow-lg"
            >
              🚨 Send SOS Alert
            </motion.button>
          </motion.div>

          {/* Share Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass dark:glass-dark rounded-xl p-6"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <MapPinIcon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Share Location
              </h2>
            </div>

            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Share your current location with trusted contacts
            </p>

            {location ? (
              <div className="mb-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-sm text-green-800 dark:text-green-400">
                  📍 Location available: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                </p>
              </div>
            ) : (
              <div className="mb-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <p className="text-sm text-yellow-800 dark:text-yellow-400">
                  ⚠️ Location not available. Please enable location services.
                </p>
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={shareLocation}
              disabled={!location}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold disabled:opacity-50"
            >
              Share My Location
            </motion.button>
          </motion.div>

          {/* Emergency Contacts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 glass dark:glass-dark rounded-xl p-6"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <PhoneIcon className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Emergency Contacts
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <input
                type="text"
                placeholder="Name*"
                value={newContact.name}
                onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
              <input
                type="tel"
                placeholder="Phone*"
                value={newContact.phone}
                onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={addEmergencyContact}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg font-semibold"
              >
                Add Contact
              </motion.button>
            </div>

            <div className="space-y-3">
              {emergencyContacts.map((contact, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg"
                >
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{contact.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{contact.phone}</p>
                  </div>
                  <PhoneIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
              ))}

              {emergencyContacts.length === 0 && (
                <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                  No emergency contacts added yet
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Safety;