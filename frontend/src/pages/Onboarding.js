import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    bio: '',
    interests: [],
    preferredDestinations: [],
    languages: [],
    location: { city: '', country: '' }
  });
  const { updateUser } = useAuth();
  const navigate = useNavigate();

  const interestOptions = [
    'Adventure', 'Photography', 'Food', 'Culture', 'Nature', 
    'History', 'Beach', 'Mountains', 'Wildlife', 'Nightlife',
    'Shopping', 'Art', 'Music', 'Sports', 'Hiking'
  ];

  const destinationOptions = [
    'Paris', 'Tokyo', 'New York', 'Bali', 'London', 'Dubai',
    'Barcelona', 'Rome', 'Thailand', 'Iceland', 'Peru', 'Egypt'
  ];

  const languageOptions = [
    'English', 'Spanish', 'French', 'German', 'Chinese', 
    'Japanese', 'Italian', 'Portuguese', 'Arabic', 'Hindi'
  ];

  const handleToggleArray = (array, value, field) => {
    setFormData(prev => {
      const current = prev[field];
      if (current.includes(value)) {
        return { ...prev, [field]: current.filter(item => item !== value) };
      } else {
        return { ...prev, [field]: [...current, value] };
      }
    });
  };

  const handleSubmit = async () => {
    try {
      await updateUser(formData);
      toast.success('Profile completed!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Onboarding error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 px-4 py-12">
      <div className="max-w-3xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Step {step} of 4
            </span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {Math.round((step / 4) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(step / 4) * 100}%` }}
              className="bg-gradient-to-r from-primary-600 to-purple-600 h-2 rounded-full transition-all"
            />
          </div>
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="glass dark:glass-dark rounded-2xl p-8"
        >
          {step === 1 && (
            <div>
              <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                Tell us about yourself
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Share a bit about your travel personality
              </p>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder="I'm a passionate traveler who loves exploring new cultures..."
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
              />
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                What are your interests?
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Select all that apply (choose at least 3)
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {interestOptions.map((interest) => (
                  <motion.button
                    key={interest}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleToggleArray(formData.interests, interest, 'interests')}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      formData.interests.includes(interest)
                        ? 'bg-gradient-to-r from-primary-600 to-purple-600 text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    {interest}
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                Where do you want to go?
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Select your dream destinations
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {destinationOptions.map((dest) => (
                  <motion.button
                    key={dest}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleToggleArray(formData.preferredDestinations, dest, 'preferredDestinations')}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      formData.preferredDestinations.includes(dest)
                        ? 'bg-gradient-to-r from-primary-600 to-purple-600 text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    {dest}
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                What languages do you speak?
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                This helps us find compatible travel partners
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {languageOptions.map((lang) => (
                  <motion.button
                    key={lang}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleToggleArray(formData.languages, lang, 'languages')}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      formData.languages.includes(lang)
                        ? 'bg-gradient-to-r from-primary-600 to-purple-600 text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    {lang}
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => step > 1 && setStep(step - 1)}
              disabled={step === 1}
              className="px-6 py-3 rounded-lg font-semibold bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Back
            </motion.button>

            {step < 4 ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStep(step + 1)}
                className="px-6 py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-semibold"
              >
                Next
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubmit}
                className="px-6 py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-semibold"
              >
                Complete Profile
              </motion.button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Onboarding;