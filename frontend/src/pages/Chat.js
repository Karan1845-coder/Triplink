import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import Navbar from '../components/Navbar';
import { PaperAirplaneIcon, FaceSmileIcon } from '@heroicons/react/24/outline';

const Chat = () => {
  const { chatId } = useParams();
  const { user, API_URL } = useAuth();
  const { socket } = useSocket();
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchChats();
  }, []);

  useEffect(() => {
    if (chatId) {
      fetchChat(chatId);
    }
  }, [chatId]);

  useEffect(() => {
    if (socket && activeChat) {
      socket.emit('join_chat', activeChat._id);

      socket.on('new_message', (message) => {
        setMessages(prev => [...prev, message]);
      });

      socket.on('user_typing', () => {
        setIsTyping(true);
      });

      socket.on('user_stop_typing', () => {
        setIsTyping(false);
      });

      return () => {
        socket.off('new_message');
        socket.off('user_typing');
        socket.off('user_stop_typing');
      };
    }
  }, [socket, activeChat]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchChats = async () => {
    try {
      const response = await axios.get(`${API_URL}/chat`);
      setChats(response.data);
    } catch (error) {
      console.error('Failed to fetch chats:', error);
    }
  };

  const fetchChat = async (id) => {
    try {
      const response = await axios.get(`${API_URL}/chat/${id}`);
      setActiveChat(response.data);
      setMessages(response.data.messages);
    } catch (error) {
      console.error('Failed to fetch chat:', error);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !activeChat) return;

    try {
      const response = await axios.post(`${API_URL}/chat/${activeChat._id}/messages`, {
        content: newMessage,
        type: 'text'
      });

      socket?.emit('send_message', {
        chatId: activeChat._id,
        message: response.data
      });

      setMessages(prev => [...prev, response.data]);
      setNewMessage('');
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  const handleTyping = () => {
    socket?.emit('typing', { chatId: activeChat._id, userId: user.id });
    setTimeout(() => {
      socket?.emit('stop_typing', { chatId: activeChat._id, userId: user.id });
    }, 1000);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getOtherUser = (chat) => {
    return chat.participants.find(p => p._id !== user.id);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
          {/* Chat List */}
          <div className="glass dark:glass-dark rounded-xl p-4 overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Messages
            </h2>
            <div className="space-y-2">
              {chats.map((chat) => {
                const otherUser = getOtherUser(chat);
                return (
                  <motion.div
                    key={chat._id}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => {
                      setActiveChat(chat);
                      setMessages(chat.messages);
                      socket?.emit('join_chat', chat._id);
                    }}
                    className={`p-4 rounded-lg cursor-pointer transition-all ${
                      activeChat?._id === chat._id
                        ? 'bg-gradient-to-r from-primary-600 to-purple-600 text-white'
                        : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <img
                        src={otherUser?.avatar || 'https://via.placeholder.com/40'}
                        alt={otherUser?.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate">{otherUser?.name}</h3>
                        <p className="text-sm truncate opacity-75">
                          {chat.lastMessage || 'No messages yet'}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Chat Window */}
          <div className="md:col-span-2 glass dark:glass-dark rounded-xl flex flex-col">
            {activeChat ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-3">
                    <img
                      src={getOtherUser(activeChat)?.avatar || 'https://via.placeholder.com/40'}
                      alt={getOtherUser(activeChat)?.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        {getOtherUser(activeChat)?.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {isTyping ? 'Typing...' : 'Online'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message, index) => {
                    const isMine = message.sender === user.id || message.sender._id === user.id;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-xs md:max-w-md px-4 py-2 rounded-2xl ${
                            isMine
                              ? 'bg-gradient-to-r from-primary-600 to-purple-600 text-white'
                              : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white'
                          }`}
                        >
                          <p>{message.content}</p>
                          {message.sentiment && (
                            <span className="text-xs opacity-75 mt-1 block">
                              Mood: {message.sentiment.label}
                            </span>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-2">
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                      <FaceSmileIcon className="h-6 w-6 text-gray-500" />
                    </button>
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => {
                        setNewMessage(e.target.value);
                        handleTyping();
                      }}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      placeholder="Type a message..."
                      className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={sendMessage}
                      className="p-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg"
                    >
                      <PaperAirplaneIcon className="h-6 w-6" />
                    </motion.button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-500 dark:text-gray-400">
                Select a chat to start messaging
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;