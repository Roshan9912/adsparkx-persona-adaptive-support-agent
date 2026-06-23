# 🌍 AI Travel Planner

A sophisticated multi-user trip planning application powered by artificial intelligence. Plan your perfect journey with AI-generated itineraries, smart budget estimates, hotel recommendations, and personalized activity suggestions.

![Status](https://img.shields.io/badge/status-production--ready-green)
![License](https://img.shields.io/badge/license-MIT-blue)
![Node](https://img.shields.io/badge/node-%3E%3D18-brightgreen)
![React](https://img.shields.io/badge/react-19-blue)

## ✨ Features

- 🔐 **Secure Multi-User Authentication** - JWT-based with strict data isolation
- 🤖 **AI-Powered Itinerary Generation** - Groq LLM creates personalized day-by-day plans
- 🌤️ **Weather-Aware Packing Assistant** - Smart packing lists categorized by climate and activities
- 💰 **Smart Budget Estimation** - Detailed cost breakdowns for all trip aspects
- 🏨 **Hotel Recommendations** - Curated options across budget tiers
- ✏️ **Editable Itineraries** - Add, remove, or regenerate activities
- 📱 **Responsive Design** - Beautiful UI that works on all devices
- ⚡ **Real-time Feedback** - Toast notifications and error handling

## 🎯 Core Requirements

### ✅ Authentication & Authorization
- Secure user registration and login
- JWT token-based authentication
- Protected endpoints with authorization middleware
- Complete data isolation between users

### ✅ Trip Planning
- AI-generated day-by-day itineraries
- Customizable based on:
  - Destination
  - Duration (1-90 days)
  - Budget tier (Budget/Standard/Premium)
  - Interests (Food, Culture, Adventure, Shopping, etc.)

### ✅ Budget Estimation
- Transport costs
- Accommodation expenses
- Food budget breakdown
- Activity costs
- Total trip estimation

### ✅ Hotel Suggestions
- Budget-friendly options
- Mid-range accommodations
- Luxury properties
- Ratings and per-night costs

### ✅ Itinerary Customization
- Add new activities
- Remove existing activities
- Regenerate specific days with custom instructions
- Update activity details

### ✅ Production Quality
- Clean, maintainable code
- Proper error handling
- Input validation (frontend & backend)
- Security best practices
- Responsive UI/UX

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB database
- Groq API key (get from https://console.groq.com)

### Installation

1. **Clone and setup backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your credentials
   npm run dev
   ```

2. **Setup frontend** (in new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. **Visit application**
   - Open http://localhost:3000
   - Register a new account
   - Start planning your trips!

See [SETUP.md](./SETUP.md) for detailed setup instructions.

## 📁 Project Structure

```
ai-travel-planner/
├── backend/               # Express.js API server
│   ├── controllers/      # Request handlers
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API endpoints
│   ├── middleware/       # Auth & validation
│   ├── services/         # Business logic (Groq LLM)
│   └── config/           # Database config
│
├── frontend/             # Next.js application
│   ├── app/              # Pages & layouts
│   ├── components/       # Reusable UI components
│   ├── context/          # React context (auth)
│   ├── services/         # API client
│   ├── types/            # TypeScript types
│   └── public/           # Static assets
```

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register        Register new user
POST   /api/auth/login           Login user
```

### Users
```
GET    /api/users/profile        Get user profile [Protected]
```

### Trips
```
POST   /api/trips                Create new trip [Protected]
GET    /api/trips                Get all user trips [Protected]
GET    /api/trips/:id            Get trip details [Protected]
DELETE /api/trips/:id            Delete trip [Protected]
PATCH  /api/trips/:id/add-activity       Add activity [Protected]
PATCH  /api/trips/:id/remove-activity    Remove activity [Protected]
PATCH  /api/trips/:id/regenerate-day     Regenerate day [Protected]
```

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js 5
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **AI Integration**: Groq API (Llama 3.3 70B model)
- **Security**: bcryptjs for password hashing

### Frontend
- **Framework**: Next.js 16 (React 19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **HTTP**: Axios
- **UI Icons**: Lucide React
- **Notifications**: React Hot Toast

## 📸 Screenshots

### Landing Page
Beautiful hero section with feature highlights and CTA buttons

### Dashboard
- **Left Sidebar**: Trip list with quick actions
- **Main Area**: Detailed trip view with itinerary, budget, and hotels

### Trip Creation
- Simple form for destination, duration, budget, and interests
- Real-time validation and error display
- Success/error notifications

### Itinerary Editor
- Day-by-day activities
- Add/remove/regenerate capabilities
- Budget tracking per activity
- Time-of-day categorization

## 🔒 Security Features

- ✅ Password hashing with bcryptjs (salt rounds: 10)
- ✅ JWT tokens with expiration (7 days)
- ✅ CORS configuration
- ✅ Input validation & sanitization
- ✅ Authorization checks on all protected routes
- ✅ User data isolation
- ✅ Secure MongoDB connection

## 💡 Usage Example

```javascript
// 1. Register
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure123"
}

// 2. Create Trip
POST /api/trips
Headers: Authorization: Bearer <token>
{
  "destination": "Tokyo",
  "durationDays": 5,
  "budgetTier": "Medium",
  "interests": ["Food", "Culture", "Shopping"]
}

// 3. Get Trips
GET /api/trips
Headers: Authorization: Bearer <token>

// 4. Add Activity
PATCH /api/trips/:id/add-activity
Headers: Authorization: Bearer <token>
{
  "dayNumber": 1,
  "activity": {
    "title": "Visit Senso-ji Temple",
    "description": "Ancient Buddhist temple",
    "estimatedCostUSD": 5,
    "timeOfDay": "Morning"
  }
}
```

## 🎓 Learning Resources

This project demonstrates:
- MERN stack development
- RESTful API design
- JWT authentication
- MongoDB schema design
- Next.js full-stack development
- Tailwind CSS responsive design
- Error handling and validation
- Security best practices

## 🚀 Deployment

### Backend (Render.com)
1. Push to GitHub
2. Connect repository to Render
3. Set environment variables:
   - `MONGO_URI`: MongoDB connection string
   - `JWT_SECRET`: Secure random string
   - `GROQ_API_KEY`: Your Groq API key
4. Deploy

**Render URL**: https://your-service-name.onrender.com

### Frontend (Vercel)
1. Connect GitHub to Vercel
2. Set environment variable:
   - `NEXT_PUBLIC_API_URL`: Your Render backend URL
3. Automatic deployment on push to main

**Vercel URL**: https://your-project.vercel.app

See [SETUP.md](./SETUP.md) for detailed deployment guide.

## 📝 Environment Variables

See `.env.example` files in both backend and frontend directories for required variables.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Created with ❤️ for travel enthusiasts and developers

## 🙏 Acknowledgments

- Google Gemini API for LLM capabilities
- Groq API for LLM capabilities
- MongoDB for database
- Next.js and Express communities
- Render for reliable backend hosting

---

**Ready to plan your next adventure? Start using AI Travel Planner today!** ✈️🌍
