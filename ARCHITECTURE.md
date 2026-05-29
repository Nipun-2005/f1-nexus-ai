# 🏗️ F1 Nexus AI - Architecture & Design Patterns

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT (React)                       │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Components    │  Pages    │  Services  │  Context   │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────────────┬────────────────────────────────┘
                             │
                        HTTP/CORS
                             │
┌────────────────────────────▼────────────────────────────────┐
│                   SERVER (Express)                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Routes  │  Controllers  │  Services  │  Middleware │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────────────┬────────────────────────────────┘
                             │
                    ┌────────┼────────┐
                    │        │        │
                 MongoDB  OpenAI  RapidAPI
                    │        │        │
```

---

## 🔄 Request/Response Flow

### Authentication Flow
```
1. User inputs credentials → RegisterPage/LoginPage
2. Form submission → authAPI.register/login()
3. API call → Backend /auth/register or /auth/login
4. Controller validates input
5. Hash password (bcrypt) / Find user
6. Generate JWT token
7. Return token + user data
8. Frontend: Save token to localStorage
9. AuthContext updated
10. Redirect to home
```

### Protected API Call Flow
```
1. User clicks "Summarize News"
2. NewsCard component → newsAPI.summarizeNews()
3. Axios interceptor adds: Authorization: Bearer {token}
4. Request → /api/news/summarize
5. authMiddleware extracts token, verifies JWT
6. Controller receives req.user (decoded token)
7. Call openaiService.generateNewsSummary()
8. Save to MongoDB via NewsSummary model
9. Return summary data
10. Frontend updates UI with result
```

---

## 📦 Design Patterns Used

### 1. **Model-View-Controller (MVC)**

**Models** (Database Layer)
```javascript
// models/User.js
const userSchema = new mongoose.Schema({...})
userSchema.pre('save', hashPassword)
userSchema.methods.matchPassword = async function() {...}
```

**Controllers** (Business Logic)
```javascript
// controllers/authController.js
exports.register = async (req, res) => {
  // Validation
  // Database operation
  // Response
}
```

**Routes** (URL Mapping)
```javascript
// routes/authRoutes.js
router.post('/register', authController.register)
```

### 2. **Service Layer Pattern**

Separates external API calls from controllers:

```javascript
// services/openaiService.js
const generateNewsSummary = async (newsText) => {
  // OpenAI API call logic
}

// controllers/newsController.js
const aiSummary = await generateNewsSummary(text)
```

**Benefits:**
- Easy to test (mock services)
- Reusable across controllers
- Single responsibility

### 3. **Middleware Pattern**

```javascript
// middleware/authMiddleware.js
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]
  const decoded = jwt.verify(token, JWT_SECRET)
  req.user = decoded  // Attach to request
  next()              // Pass to next middleware/controller
}

// Usage in routes
router.post('/chat', authMiddleware, aiController.chat)
```

### 4. **Context API + Hooks Pattern (Frontend)**

```javascript
// context/AuthContext.js
export const AuthContext = createContext()
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  return <AuthContext.Provider value={{...}}>{children}</AuthContext.Provider>
}

// hooks/useAuth.js
export const useAuth = () => {
  return useContext(AuthContext)
}

// Usage in component
const { user, token, login } = useAuth()
```

**Benefits:**
- Global state without Redux
- Cleaner component code
- Easy authentication tracking

### 5. **API Client Pattern (Frontend)**

```javascript
// Centralized axios instance with interceptors
const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL
})

// Auto-attach token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Organized API methods
export const authAPI = { register, login }
export const newsAPI = { getNews, summarizeNews }
```

---

## 🔐 Security Architecture

### Password Security
```javascript
// Backend: Hash before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next()
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
  next()
})

// Authentication: Compare on login
const isMatch = await bcrypt.compare(password, user.password)
```

### Token Security
```javascript
// JWT with expiry
const token = jwt.sign(
  { userId, role },
  JWT_SECRET,
  { expiresIn: '7d' }
)

// Verification in middleware
jwt.verify(token, JWT_SECRET) // Throws if invalid/expired
```

### Role-Based Access
```javascript
// Custom middleware for role check
const roleMiddleware = (allowedRoles) => (req, res, next) => {
  if (!allowedRoles.includes(req.user.role)) {
    return res.status(403).json({ message: 'Access denied' })
  }
  next()
}

// Usage
router.get('/admin/stats', authMiddleware, roleMiddleware(['admin']), ...)
```

---

## 📱 Component Architecture

### Stateless Component (Presentational)
```javascript
// Simple UI component, no logic
const TeamCard = ({ team }) => (
  <div className="team-card">
    <h3>{team.name}</h3>
    <p>{team.principal}</p>
  </div>
)
```

### Stateful Component (Container)
```javascript
// Manages state and API calls
const NewsPage = () => {
  const [summaries, setSummaries] = useState([])
  
  useEffect(() => {
    fetchSummaries()
  }, [])
  
  return <div>{summaries.map(...)}</div>
}
```

### Component with Hooks
```javascript
// Reusable logic with hooks
const useDrivers = () => {
  const [drivers, setDrivers] = useState([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    driverAPI.getDrivers().then(setDrivers)
  }, [])
  
  return { drivers, loading }
}

// Usage
const DriversPage = () => {
  const { drivers, loading } = useDrivers()
  return <Leaderboard standings={drivers} />
}
```

---

## 🗄️ Database Design Patterns

### Embedding (One-to-One)
```javascript
// User's personal stats embedded
const userSchema = new Schema({
  name: String,
  profile: {
    avatar: String,
    bio: String
  }
})
```

### Referencing (One-to-Many)
```javascript
// NewsSummary references User
const newsSummarySchema = new Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  aiSummary: String
})

// Query with population
NewsSummary.find().populate('userId', 'name email')
```

### Denormalization (Performance)
```javascript
// Store driver name in comparison (no lookup needed)
const driverComparisonSchema = new Schema({
  driver1: {
    id: String,
    name: String,  // Denormalized for speed
    code: String
  },
  statsSnapshot: {
    wins: Number,
    podiums: Number
  }
})
```

---

## 🚀 Error Handling Strategy

### Backend Error Handling
```javascript
// Try-catch in controller
exports.getChatHistory = async (req, res) => {
  try {
    const history = await ChatLog.find({ userId: req.user.userId })
    res.status(200).json({ history })
  } catch (error) {
    console.error('Error:', error)
    res.status(500).json({ message: error.message })
  }
}

// Global error middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ message: 'Internal server error' })
})
```

### Frontend Error Handling
```javascript
// API calls with error handling
try {
  const response = await newsAPI.summarizeNews(...)
  setSummary(response.data.summary)
} catch (err) {
  setError(err.response?.data?.message || 'Failed to summarize')
  // Show error to user
}

// Loading state feedback
{loading ? <Spinner /> : <Content />}
{error && <ErrorMessage message={error} />}
```

---

## 🔄 Data Flow Example: Compare Drivers

```
Frontend:
1. User selects Driver 1 & 2
2. Click "Generate Comparison"
3. DriverComparison component → driverAPI.compareDrivers()

API Call:
4. POST /api/drivers/compare with driver IDs
5. axios interceptor adds Bearer token

Backend:
6. Routes passes to driverController.compareDrivers
7. authMiddleware validates token
8. Controller receives driver IDs
9. Calls rapidApiService.getDriverStats(driver1Id)
10. Calls rapidApiService.getDriverStats(driver2Id)
11. Calls openaiService.generateComparisonInsight()
12. Creates DriverComparison document in MongoDB
13. Returns comparison data

Frontend:
14. Axios response handler receives data
15. Component updates state with comparison
16. UI re-renders showing results
17. User can see stats and AI insight
```

---

## 📊 State Management

### Authentication State (Global)
```javascript
const { user, token, login, logout } = useAuth()
// Accessed from any component
// Persisted to localStorage
```

### Component State (Local)
```javascript
const [drivers, setDrivers] = useState([])
const [loading, setLoading] = useState(false)
// Individual component concerns
```

### Form State (Local)
```javascript
const [formData, setFormData] = useState({
  email: '',
  password: ''
})

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  })
}
```

---

## 🎨 Styling Architecture

### Global Styles
```css
/* global.css */
:root {
  --primary-bg: #0a0e27;
  --accent-red: #e74c3c;
}
* { margin: 0; padding: 0; }
body { font-family: ...; }
```

### Component Styles
```css
/* components.css */
.news-card { ... }
.chat-panel { ... }
```

### Utility Classes
```css
.mt-2 { margin-top: 1rem; }
.text-accent { color: var(--accent-red); }
.flex { display: flex; }
```

**Benefits:**
- Consistent spacing/colors
- Reusable patterns
- Easy to maintain theme

---

## 🧪 Testing Approach

### What to Test (Backend)
```javascript
// Test auth
✓ Register with valid data
✓ Reject weak passwords
✓ Login with correct credentials
✓ Reject invalid credentials

// Test API
✓ Middleware rejects no token
✓ Middleware rejects expired token
✓ Controller returns expected data
✓ Admin middleware blocks non-admins
```

### What to Test (Frontend)
```javascript
✓ Components render correctly
✓ Form submissions work
✓ Error messages display
✓ Protected routes redirect after logout
✓ API integration works end-to-end
```

---

## 🚀 Performance Optimizations

### Backend
- Database indexing on frequently queried fields
- Pagination for large datasets
- Caching layer for static data
- Connection pooling for MongoDB

### Frontend
- Code splitting with React.lazy()
- Memoization with useMemo
- Event debouncing for search
- Image lazy loading

---

## 📚 Code Quality Standards

### Naming Conventions
```javascript
✓ Constants: UPPERCASE_WITH_UNDERSCORES
✓ Functions: camelCase (verbs first)
✓ Classes: PascalCase
✓ Components: PascalCase
✓ Files: descriptive-kebab-case.js

getDriverStats()      // Function
GET_DRIVERS           // Constant
UserModel             // Class/Component
NewsCard.js           // File
```

### Comments & Documentation
```javascript
/**
 * Generates AI summary from news text
 * @param {string} newsText - Original news article
 * @returns {Promise<string>} AI-generated summary
 */
const generateNewsSummary = async (newsText) => {
  // Implementation
}
```

---

## 🔗 Dependencies & Structure

```
Frontend Dependencies:
- react 18.2 (UI framework)
- axios (HTTP client)
- framer-motion (animations)
- react-router-dom (routing)
- chart.js (graphs)

Backend Dependencies:
- express (web server)
- mongoose (MongoDB ORM)
- jsonwebtoken (auth)
- bcryptjs (hashing)
- axios (HTTP client)
```

---

## 📈 Scalability Considerations

1. **Database**: Add sharding for large collections
2. **Caching**: Implement Redis for frequently accessed data
3. **CDN**: Serve static files from CDN
4. **API**: Add rate limiting middleware
5. **Monitoring**: Add error tracking (Sentry)
6. **Load Balancing**: Deploy multiple backend instances

---

**This architecture ensures clean, maintainable, and scalable code for production use.**
