# 🌍 TripLink – AI Travel Partner Finder

> **Find Your Perfect Travel Partner**  
> AI-powered matchmaking connects you with compatible travel companions for safer, more exciting adventures worldwide.

![TripLink Banner](https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=300&fit=crop)

---

## ✨ Features

### 🤖 AI-Powered Matchmaking
- Smart compatibility scoring based on travel preferences, interests, and personality
- Personalized partner recommendations using advanced algorithms
- Real-time sentiment analysis in chat conversations
- Fake profile and scam detection

### 💬 Real-Time Communication
- Instant messaging with Socket.io
- Typing indicators
- Emoji support
- Mood insights from AI sentiment analysis

### 🛡️ Safety First
- Emergency SOS alerts
- Live location sharing
- Emergency contact management
- Verified user badges
- Report and block functionality
- 24/7 safety monitoring

### 🎯 Smart Features
- **Connection Requests**: LinkedIn-style connection system
- **Match Analytics**: Visual compatibility breakdowns with charts
- **Trip Planning**: Coordinate with travel partners
- **Admin Dashboard**: Comprehensive management panel

### 🎨 Modern UI/UX
- **Glassmorphic Design**: Beautiful, modern interface
- **Dark/Light Mode**: Seamless theme switching
- **Responsive**: Perfect on mobile, tablet, and desktop
- **Smooth Animations**: Framer Motion powered interactions
- **Accessible**: WCAG compliant

---

## 🧠 Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Chart.js** - Data visualization
- **Socket.io Client** - Real-time communication
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **Socket.io** - WebSocket server
- **JWT** - Authentication
- **Passport.js** - OAuth integration

### AI/ML
- **OpenAI GPT** - Sentiment analysis & profile verification
- **Custom Algorithm** - Compatibility matching

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- MongoDB (local or Atlas)
- OpenAI API key (optional, for AI features)
- Google OAuth credentials (optional, for Google login)

### Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/triplink.git
cd triplink
```

#### 2. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your credentials
nano .env
```

**Required .env variables:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/triplink
JWT_SECRET=your_super_secret_jwt_key_here
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
OPENAI_API_KEY=your_openai_api_key
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
SESSION_SECRET=your_session_secret
```

```bash
# Start the backend server
npm run dev
```

Backend will run on `http://localhost:5000`

#### 3. Frontend Setup
```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
echo "REACT_APP_SOCKET_URL=http://localhost:5000" >> .env

# Start the frontend
npm start
```

Frontend will run on `http://localhost:3000`

---

## 📁 Project Structure

```
triplink/
├── backend/
│   ├── config/
│   │   └── passport.js          # Google OAuth configuration
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── models/
│   │   ├── User.js              # User schema
│   │   ├── ConnectionRequest.js # Connection request schema
│   │   ├── Chat.js              # Chat and message schema
│   │   └── Safety.js            # Safety alerts and reports
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   ├── users.js             # User management
│   │   ├── matches.js           # AI matching & recommendations
│   │   ├── requests.js          # Connection requests
│   │   ├── chat.js              # Messaging
│   │   ├── safety.js            # Safety features
│   │   └── admin.js             # Admin panel
│   ├── utils/
│   │   └── aiMatch.js           # AI algorithms
│   ├── server.js                # Express app & Socket.io
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js        # Navigation bar
│   │   │   ├── PrivateRoute.js  # Protected routes
│   │   │   └── AdminRoute.js    # Admin-only routes
│   │   ├── context/
│   │   │   ├── AuthContext.js   # Authentication state
│   │   │   ├── ThemeContext.js  # Dark/light mode
│   │   │   └── SocketContext.js # Socket.io connection
│   │   ├── pages/
│   │   │   ├── Landing.js       # Landing page
│   │   │   ├── Login.js         # Login page
│   │   │   ├── Signup.js        # Registration
│   │   │   ├── Onboarding.js    # Profile setup
│   │   │   ├── Dashboard.js     # Main dashboard
│   │   │   ├── Profile.js       # User profiles
│   │   │   ├── Requests.js      # Connection requests
│   │   │   ├── Chat.js          # Messaging
│   │   │   ├── Matches.js       # AI recommendations
│   │   │   ├── Safety.js        # Safety center
│   │   │   ├── Settings.js      # User settings
│   │   │   └── AdminPanel.js    # Admin dashboard
│   │   ├── App.js               # Main app component
│   │   ├── index.js             # Entry point
│   │   └── index.css            # Global styles
│   ├── tailwind.config.js       # Tailwind configuration
│   └── package.json
│
└── README.md
```

---

## 🎯 Key Features Explained

### 1. AI Matchmaking Algorithm
The matching algorithm calculates compatibility based on:
- **Travel Style** (30 points): Adventure, luxury, budget, cultural, etc.
- **Common Interests** (25 points): Shared hobbies and activities
- **Destinations** (20 points): Overlapping travel goals
- **Languages** (15 points): Communication compatibility
- **Preferences** (10 points): Age, gender preferences

**Total Score**: 0-100% compatibility

### 2. Real-Time Chat with AI Insights
- Messages analyzed for sentiment (positive/neutral/negative)
- Mood tracking helps identify communication patterns
- Safety alerts for suspicious behavior
- Emoji reactions and typing indicators

### 3. Safety Features
- **SOS Button**: Instant emergency alert to contacts and admin
- **Location Sharing**: Real-time GPS sharing with trusted contacts
- **Emergency Contacts**: Store and manage emergency contacts
- **Report System**: Flag inappropriate behavior
- **Verification Badges**: Trust indicators

### 4. Connection Flow
1. View AI recommendations
2. Check compatibility score and breakdown
3. Send connection request with optional message
4. Receive/Accept/Reject requests
5. Start chatting with connections
6. Plan trips together

---

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/google` - Google OAuth

### Users
- `GET /api/users/me` - Get current user
- `PUT /api/users/me` - Update profile
- `GET /api/users/:id` - Get user by ID
- `GET /api/users` - Search users

### Matches
- `GET /api/matches/recommendations` - AI recommendations
- `GET /api/matches/score/:userId` - Calculate compatibility
- `GET /api/matches/analytics` - Match analytics

### Connection Requests
- `POST /api/requests` - Send request
- `GET /api/requests/sent` - Get sent requests
- `GET /api/requests/received` - Get received requests
- `GET /api/requests/accepted` - Get connections
- `PUT /api/requests/:id/accept` - Accept request
- `PUT /api/requests/:id/reject` - Reject request

### Chat
- `GET /api/chat` - Get all chats
- `GET /api/chat/:id` - Get specific chat
- `POST /api/chat/create` - Create chat
- `POST /api/chat/:id/messages` - Send message

### Safety
- `POST /api/safety/sos` - Send SOS alert
- `POST /api/safety/report` - Submit report
- `POST /api/safety/share-location` - Share location
- `PUT /api/safety/emergency-contacts` - Update contacts

### Admin (Requires Admin Role)
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/users` - Manage users
- `GET /api/admin/reports` - View reports
- `GET /api/admin/alerts` - View safety alerts

---

## 🎨 Customization

### Theme Colors
Edit `frontend/tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      primary: {
        500: '#3b82f6',  // Change primary color
        600: '#2563eb',
        // ...
      }
    }
  }
}
```

### AI Configuration
Edit `backend/utils/aiMatch.js` to adjust:
- Matching algorithm weights
- Sentiment analysis sensitivity
- Fake profile detection thresholds

---

## 🚢 Deployment

### Backend (Heroku/Railway)
```bash
# Set environment variables
heroku config:set MONGODB_URI=your_atlas_uri
heroku config:set JWT_SECRET=your_secret
# ... other variables

# Deploy
git push heroku main
```

### Frontend (Vercel/Netlify)
```bash
# Build
cd frontend
npm run build

# Deploy to Vercel
vercel --prod

# Or Netlify
netlify deploy --prod --dir=build
```

### Database (MongoDB Atlas)
1. Create cluster at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Get connection string
3. Update `MONGODB_URI` in `.env`

---

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- OpenAI for GPT API
- Unsplash for images
- Heroicons for beautiful icons
- The amazing open-source community

---

## 📧 Contact & Support

- **Email**: support@triplink.com
- **Website**: https://triplink.com
- **Twitter**: [@TripLinkApp](https://twitter.com/triplinkapp)

---

## 🗺️ Roadmap

- [ ] Mobile app (React Native)
- [ ] Trip planning tools
- [ ] Group travel features
- [ ] Video calls
- [ ] Travel insurance integration
- [ ] Multi-language support
- [ ] AI itinerary generator

---

**Built with ❤️ by the TripLink Team**

*Making travel safer and more social, one connection at a time.*