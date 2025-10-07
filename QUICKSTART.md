# 🚀 TripLink Quick Start Guide

Get up and running with TripLink in 5 minutes!

## Prerequisites
- Node.js 16+ installed
- MongoDB running (or MongoDB Atlas account)
- Terminal/Command prompt

## Step 1: Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## Step 2: Configure Environment Variables

### Backend (.env)
```bash
cd backend
cp .env.example .env
```

**Minimal configuration (without AI/OAuth):**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/triplink
JWT_SECRET=your_random_secret_key_here_12345
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
SESSION_SECRET=another_random_secret_67890
```

### Frontend (.env)
```bash
cd frontend
cp .env.example .env
```

Should contain:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

## Step 3: Start the Application

Open **two terminal windows**:

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
✅ Backend running on http://localhost:5000

### Terminal 2 - Frontend
```bash
cd frontend
npm start
```
✅ Frontend running on http://localhost:3000

## Step 4: Create Your First Account

1. Visit http://localhost:3000
2. Click "Join Now"
3. Fill in registration form:
   - Name: John Doe
   - Email: john@example.com
   - Password: password123
   - Gender: Male
   - Travel Style: Adventure
4. Complete onboarding:
   - Add bio
   - Select interests (choose at least 3)
   - Pick dream destinations
   - Select languages

## Step 5: Explore Features

### Test User Flow
1. **Dashboard** - See AI recommendations
2. **Matches** - View compatibility analytics
3. **Send Request** - Click on a recommended user
4. **Safety Center** - Set up emergency contacts
5. **Settings** - Update your profile

### Create Second User (for testing)
1. Logout
2. Create another account with different preferences
3. Login with first account
4. You should see the new user in recommendations!

## 🎉 You're All Set!

The app is now running with:
- ✅ Authentication (JWT)
- ✅ AI Matchmaking (without OpenAI - using fallback algorithm)
- ✅ Real-time Chat (Socket.io)
- ✅ Safety Features
- ✅ Dark/Light Theme
- ✅ Responsive Design

## Optional: Enable Advanced Features

### Add OpenAI Integration
1. Get API key from https://platform.openai.com
2. Add to `backend/.env`:
   ```env
   OPENAI_API_KEY=sk-your-key-here
   ```
3. Restart backend
4. Now you have:
   - Advanced sentiment analysis
   - Fake profile detection
   - Better AI insights

### Add Google OAuth
1. Create project at https://console.cloud.google.com
2. Enable Google+ API
3. Create OAuth credentials
4. Add to `backend/.env`:
   ```env
   GOOGLE_CLIENT_ID=your-client-id
   GOOGLE_CLIENT_SECRET=your-client-secret
   GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
   ```
5. Restart backend
6. "Sign in with Google" now works!

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# Start MongoDB locally
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env
```

### Port Already in Use
```bash
# Change PORT in backend/.env to 5001
# Update REACT_APP_API_URL in frontend/.env
```

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Next Steps

- Read full [README.md](README.md) for detailed documentation
- Check [API Documentation](#) for endpoint details
- Join our [Discord Community](#) for support

## 🎯 Testing Checklist

- [ ] User registration works
- [ ] Login/Logout works
- [ ] Profile updates save
- [ ] Match recommendations appear
- [ ] Connection requests send/receive
- [ ] Chat messages send
- [ ] Theme toggle works
- [ ] Responsive on mobile

---

**Need Help?** Open an issue on GitHub or contact support@triplink.com

Happy Traveling! ✈️🌍