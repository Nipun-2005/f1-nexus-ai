# 🚀 F1 Nexus AI - Installation & Setup Guide

## ⚡ Quick Installation (5-10 minutes)

### Step 1: Get API Keys

Before starting, gather these:

1. **RapidAPI F1 Key**
   - Go to [https://rapidapi.com/api-sports/api/api-formula-1](https://rapidapi.com/api-sports/api/api-formula-1)
   - Click "Subscribe to Test"
   - Copy your API key from Dashboard

2. **OpenAI API Key**
   - Go to [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
   - Create new secret key
   - Copy and save securely

3. **MongoDB**
   - Option A: Local MongoDB - Download from [mongodb.com](https://www.mongodb.com/try/download/community)
   - Option B: MongoDB Atlas - Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Get your connection string

---

### Step 2: Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file with your keys
cat > .env << EOF
MONGODB_URI=mongodb://localhost:27017/f1-nexus-ai
JWT_SECRET=your_secret_key_minimum_32_characters_long
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
RAPIDAPI_KEY=your_rapidapi_key_here
RAPIDAPI_HOST=api-formula-1.p.rapidapi.com
OPENAI_API_KEY=your_openai_key_here
FRONTEND_URL=http://localhost:3000
ADMIN_SECRET=admin_secret_here
EOF

# Start backend server
npm run dev
```

✅ Backend running on `http://localhost:5000`

---

### Step 3: Frontend Setup

```bash
# Navigate to frontend (in new terminal)
cd frontend

# Install dependencies
npm install

# Start frontend dev server
npm start
```

✅ Frontend running on `http://localhost:3000`

---

### Step 4: Test the Application

1. **Open** `http://localhost:3000` in browser
2. **Register** a new account
3. **Home Page** - View F1 news and teams
4. **News** - Click "AI Summarize" on any news
5. **Drivers** - Compare two drivers side by side
6. **Standings** - View current season rankings
7. **Calendar** - See upcoming races with countdown
8. **AI Chat** - Ask about F1 rules or drivers

---

## 🔧 Detailed Configuration

### MongoDB Setup

**Local MongoDB:**
```bash
# macOS with Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Verify connection
mongosh
```

**MongoDB Atlas (Cloud):**
1. Create cluster at [atlas.mongodb.com](https://www.mongodb.com/cloud/atlas)
2. Create database user
3. Get connection string
4. Update .env: `MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/f1-nexus-ai`

---

### Environment Variables Explained

| Variable | Purpose | Example |
|----------|---------|---------|
| `MONGODB_URI` | Database connection | `mongodb://localhost:27017/f1-nexus-ai` |
| `JWT_SECRET` | Token signing key | `min_32_char_random_string` |
| `JWT_EXPIRE` | Token expiry time | `7d` |
| `PORT` | Server port | `5000` |
| `RAPIDAPI_KEY` | F1 data API key | From RapidAPI dashboard |
| `RAPIDAPI_HOST` | RapidAPI host | `api-formula-1.p.rapidapi.com` |
| `OPENAI_API_KEY` | AI service key | From OpenAI dashboard |
| `FRONTEND_URL` | Frontend origin | `http://localhost:3000` |

---

## 📱 First-Time User Guide

### Create Test Account

```
Email: demo@f1nexus.com
Password: Demo@1234
```

### Make Yourself Admin

Open MongoDB:

```javascript
// Via mongosh or MongoDB Compass
db.users.updateOne(
  { email: "demo@f1nexus.com" },
  { $set: { role: "admin" } }
)
```

Then access `/admin` page.

---

## 🔍 API Testing

### With cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Test@1234",
    "confirmPassword": "Test@1234"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test@1234"
  }'

# Get drivers (no auth needed)
curl http://localhost:5000/api/drivers/list

# Get standings
curl http://localhost:5000/api/drivers/standings
```

---

## 🚨 Common Issues & Solutions

### Issue: "Cannot connect to MongoDB"

**Solution:**
```bash
# Check if MongoDB is running
# macOS
brew services list | grep mongodb

# Linux
systemctl status mongodb

# Windows
# Check Services > MongoDB Server

# If not running, start it
# macOS
brew services start mongodb-community
```

### Issue: "OpenAI API key invalid"

**Solution:**
1. Check key at https://platform.openai.com/api-keys
2. Ensure key is active and has billing
3. Copy exact key without spaces
4. Restart backend: `npm run dev`

### Issue: "CORS error in frontend"

**Solution:**
Make sure backend is running and check:
```bash
# Backend .env has correct FRONTEND_URL
FRONTEND_URL=http://localhost:3000

# Restart backend after changes
```

### Issue: "Port 5000 already in use"

**Solution:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill process
kill -9 <PID>

# Or change port in .env
PORT=5001
```

### Issue: "News summaries not working"

**Solution:**
1. Verify OPENAI_API_KEY is set
2. Check OpenAI account has credits
3. Check backend logs for errors
4. Test API key with curl:

```bash
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer YOUR_KEY"
```

---

## 📊 Database Collections

After first run, MongoDB will have these collections:

```bash
# View collections
db.getCollectionNames()

# Should see:
# - users
# - newssummaries
# - drivercomparisons
# - chatlogs
# - rulequerys
```

---

## 🎯 Usage Examples

### Summarize News
1. Go to News page
2. Click "AI Summarize" on any article
3. Wait for OpenAI response
4. Summary saved to MongoDB

### Compare Drivers
1. Go to Drivers page
2. Select 2 different drivers
3. Click "Generate Comparison"
4. View stats and AI insight

### Ask FIA Rules
1. Go to AI Chat
2. Select rule category
3. Enter your question
4. Click "Explain Rule"
5. Get detailed explanation

---

## 🔐 Security Checklist

- [ ] Change `JWT_SECRET` to random 32+ characters
- [ ] Change `ADMIN_SECRET` to something unique
- [ ] Store API keys securely (never commit .env)
- [ ] Enable MongoDB authentication for production
- [ ] Use HTTPS for production deployment
- [ ] Remove console.logs before deployment
- [ ] Add rate limiting middleware
- [ ] Validate all inputs on backend

---

## 📈 Performance Tips

1. **Enable MongoDB Indexing**
```javascript
// In browser MongoDB console
db.newssummaries.createIndex({ userId: 1, createdAt: -1 })
db.chatlogs.createIndex({ userId: 1, createdAt: -1 })
```

2. **Add Caching**
- Cache race calendar (changes 2-3 times/year)
- Cache team data (static data)
- Cache driver list (updated weekly)

3. **Database Optimization**
- Regular backups
- Remove old chat logs (>90 days)
- Archive old summaries

---

## 🚀 Deploy to Production

### Option 1: Deploy Backend to Railway

```bash
cd backend
railway link          # Link to Railway project
railway up           # Deploy
```

### Option 2: Deploy Frontend to Vercel

```bash
cd frontend
npm install -g vercel
vercel
```

Update `REACT_APP_API_URL` to production backend URL.

---

## 📚 Project Structure Quick Reference

```
backend/
├── models/       → Database schemas
├── controllers/  → Business logic
├── routes/       → API endpoints
├── services/     → External API calls
├── middleware/   → Auth, validation
└── server.js     → Entry point

frontend/
├── pages/        → Full page components
├── components/   → Reusable UI components
├── services/     → API functions
├── context/      → Auth state
├── styles/       → CSS files
└── App.js        → Router setup
```

---

## 🧪 Testing Checklist

- [ ] Register new account
- [ ] Login with credentials
- [ ] View news articles
- [ ] AI summarize article
- [ ] Compare two drivers
- [ ] View standings
- [ ] View race calendar
- [ ] Chat with AI
- [ ] Explain FIA rule
- [ ] Access admin panel (if admin)

---

## 💡 Next Steps for Enhancement

1. Add WebSocket for real-time updates
2. Implement race result notifications
3. Add driver statistics graphs
4. Create leaderboard competitions
5. Add email notifications
6. Implement payment for premium features
7. Add dark/light theme toggle
8. Implement PWA for mobile

---

## 📞 Support Resources

- Backend logs: Check terminal where `npm run dev` runs
- Frontend errors: Browser console (F12)
- Database: MongoDB Compass or mongosh
- API: Postman or cURL
- Documentation: Check README.md

---

**You're all set! 🎉 Enjoy F1 Nexus AI**
