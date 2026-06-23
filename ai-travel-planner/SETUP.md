# AI Travel Planner - Setup Guide

A multi-user AI-powered trip planning application that generates personalized itineraries, budgets, and hotel recommendations using advanced LLM technology.

## 📋 Features

- ✅ **User Authentication**: Secure registration and login with JWT tokens
- ✅ **Multi-User Support**: Strict data isolation between users
- ✅ **AI Itinerary Generation**: Day-by-day itineraries powered by Groq LLM
- ✅ **Weather-Aware Packing**: Smart packing lists categorized by climate and activities
- ✅ **Smart Budget Estimation**: Detailed cost breakdown for flights, accommodation, food, and activities
- ✅ **Hotel Recommendations**: Curated hotels in budget, mid-range, and luxury categories
- ✅ **Editable Itineraries**: Add, remove, or regenerate activities
- ✅ **Resilient API**: Comprehensive error handling
- ✅ **Responsive UI**: Beautiful, mobile-friendly interface with Tailwind CSS

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (jsonwebtoken)
- **LLM**: Groq API (Llama 3.3 70B model)
- **Password Hashing**: bcryptjs
- **Resilience**: Comprehensive error handling

### Frontend
- **Framework**: Next.js 16 (React 19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **UI Components**: Lucide React Icons
- **Notifications**: React Hot Toast

## 🚀 Quick Start

### Prerequisites
- Node.js v18+ and npm
- MongoDB database (local or MongoDB Atlas)
- Groq API key (get from https://console.groq.com)

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file** (copy from `.env.example`)
   ```bash
   cp .env.example .env
   ```

4. **Update `.env` with your credentials**
   ```
   PORT=5000
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-travel-planner
   JWT_SECRET=your-super-secure-jwt-secret-key
   GROQ_API_KEY=your-groq-api-key
   NODE_ENV=development
   ```

5. **Start the backend server**
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory** (in a new terminal)
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env.local` file**
   ```bash
   cp .env.example .env.local
   ```

4. **Update `.env.local` if backend is on different port**
   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

5. **Start the frontend development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`

## 📱 Usage

### 1. **Register/Login**
   - Visit `http://localhost:3000`
   - Create a new account or login with existing credentials
   - Accounts are secure with bcrypt password hashing

### 2. **Create a Trip**
   - Enter destination (e.g., "Tokyo", "Paris")
   - Select duration (1-90 days)
   - Choose budget tier (Budget/Standard/Premium)
   - Add interests (Food, Culture, Adventure, etc.)
   - Click "Generate Trip"

### 3. **Review Generated Content**
   - **Itinerary**: View AI-generated day-by-day activities
   - **Weather & Climate**: Destination climate and seasonal information
   - **Budget**: See detailed cost breakdown
   - **Hotels**: Browse recommended accommodations
   - **Packing List**: Get weather-aware items organized by:
     - Travel Documents (passport, visas, insurance)
     - Activity-Specific Equipment (based on your itinerary)
     - Climate Wear (based on destination weather)

### 4. **Customize Your Trip**
   - **Add Activity**: Click "Add Activity" on any day
   - **Remove Activity**: Click delete icon on activity
   - **Regenerate Day**: Provide instructions (e.g., "more outdoor activities") to regenerate a day

### 5. **Manage Trips**
   - Create multiple trips
   - Switch between trips in the sidebar
   - Delete trips (with confirmation)

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcryptjs with salt rounds
- **Authorization**: All endpoints require valid token
- **Data Isolation**: Users can only access their own trips
- **Input Validation**: Frontend and backend validation
- **CORS**: Configured for secure cross-origin requests

## 📂 Project Structure

```
ai-travel-planner/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── tripController.js
│   │   └── userController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Trip.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── tripRoutes.js
│   │   └── userRoutes.js
│   ├── services/
│   │   └── groqService.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx (Landing page)
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── dashboard/
│   │   ├── login/
│   │   └── register/
│   ├── components/
│   │   ├── AddActivityForm.tsx
│   │   ├── CreateTripForm.tsx
│   │   └── RegenerateDay.tsx
│   ├── context/
│   │   └── AuthContext.tsx
│   ├── services/
│   │   └── api.ts
│   ├── types/
│   │   └── trip.ts
│   ├── package.json
│   └── .env.example
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/profile` - Get user profile (protected)

### Trips
- `POST /api/trips` - Create new trip (protected)
- `GET /api/trips` - Get all user trips (protected)
- `GET /api/trips/:id` - Get trip details (protected)
- `DELETE /api/trips/:id` - Delete trip (protected)
- `PATCH /api/trips/:id/add-activity` - Add activity (protected)
- `PATCH /api/trips/:id/remove-activity` - Remove activity (protected)
- `PATCH /api/trips/:id/regenerate-day` - Regenerate day (protected)
- `PATCH /api/trips/:id/update-packing-item` - Update packing list (protected)

## 🚀 Deployment Guide

### Backend Deployment (Render)

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy on Render.com**
   - Go to https://render.com
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Select the backend folder as the root directory
   - Choose Node as the environment
   - Set build command: `npm install`
   - Set start command: `node server.js`

3. **Configure Environment Variables on Render**
   - `PORT`: 5000
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: Generate a secure random string
   - `GROQ_API_KEY`: Your Groq API key
   - `NODE_ENV`: production

4. **Deploy and Get URL**
   - Your backend will be available at: `https://your-service-name.onrender.com/api`

### Frontend Deployment (Vercel)

1. **Deploy via Vercel CLI or GitHub**
   ```bash
   npm install -g vercel
   cd frontend
   vercel
   ```

   OR connect your GitHub repo to Vercel dashboard at https://vercel.com

2. **Configure Environment Variables**
   - `NEXT_PUBLIC_API_URL`: Set to your Render backend URL
   - Example: `https://ai-travel-planner-backend.onrender.com/api`

3. **Verify Deployment**
   - Frontend available at: `https://your-project.vercel.app`
   - Both frontend and backend communicating correctly

### Testing Production Deployment

1. **Verify backend connectivity**
   ```bash
   curl https://your-backend-url.onrender.com/api/health
   ```

2. **Test full flow**
   - Register new account
   - Create a trip
   - Verify AI generation works
   - Check packing list displays correctly

### Environment Variables Checklist

- [ ] Backend MONGO_URI is valid
- [ ] Backend JWT_SECRET is set
- [ ] Backend GROQ_API_KEY is configured
- [ ] Frontend NEXT_PUBLIC_API_URL points to backend
- [ ] MongoDB Atlas IP whitelist includes Render
- [ ] Groq API is accessible from Render

## 🔐 API Key Setup

### Groq API Key
1. Go to https://console.groq.com
2. Sign up or log in
3. Create new API key
4. Copy the key
5. Add to .env files (backend) and environment variables (Render)

### MongoDB Atlas
1. Go to https://www.mongodb.com/cloud/atlas
2. Create cluster
3. Set up database user
4. Whitelist IP addresses:
   - Your development machine IP
   - Render IP ranges (0.0.0.0/0 for testing)
5. Copy connection string to MONGO_URI

## ⚠️ Production Considerations

1. **Security**
   - Never commit .env files
   - Use strong JWT_SECRET
   - Enable HTTPS on all endpoints
   - Set CORS to specific domain

2. **Performance**
   - MongoDB indexes on userId field
   - Caching for hotel recommendations
   - Rate limiting on API endpoints

3. **Monitoring**
   - Set up error logging
   - Monitor API response times
   - Track Groq API usage

4. **Scaling**
   - Use connection pooling for MongoDB
   - Consider microservices for LLM requests
   - Implement caching layer

## 🎯 Requirements Met

### ✅ Authentication & Authorization
- Secure user authentication with JWT
- Authorization enforced on all protected routes
- Users cannot access other users' data

### ✅ Trip Input Form
- Destination input
- Duration in days (1-90)
- Budget tier selection (Low/Medium/High)
- Multiple interests selection

### ✅ AI Itinerary Generator
- Day-by-day activities generated by Groq LLM (Llama 3.3 70B)
- Customizable based on interests and budget
- Each activity includes title, description, cost, and time of day
- Weather-aware recommendations

### ✅ Weather-Aware Packing Assistant
- Smart packing lists based on destination climate
- Three categories:
  - Travel Documents (essential travel items)
  - Activity-Specific Equipment (based on planned activities)
  - Climate Wear (appropriate clothing for weather)

### ✅ Budget Estimation
- Transport cost estimation
- Accommodation costs
- Food cost estimation
- Activities cost breakdown
- Total budget calculation

### ✅ Editable Itinerary
- Add new activities to any day
- Remove activities from itinerary
- Regenerate entire day with custom instructions

### ✅ Hotel Suggestions
- Budget-friendly options
- Mid-range hotels
- Luxury accommodations
- Ratings and nightly costs

### ✅ Frontend
- Built with Next.js and React
- Styled with Tailwind CSS
- Responsive design
- Accessible components
- Toast notifications for feedback

### ✅ Backend
- Node.js with Express
- MongoDB database
- Proper error handling
- Clean code architecture
- Reusable services

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
MONGO_URI=mongodb connection string
JWT_SECRET=super-secure-secret-key
GROQ_API_KEY=your-groq-api-key
NODE_ENV=development
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 🧪 Testing the Application

1. **Register a new account**
   ```
   Name: John Doe
   Email: john@example.com
   Password: secure123
   ```

2. **Create a trip**
   ```
   Destination: Tokyo
   Days: 5
   Budget: Medium
   Interests: Food, Culture, Shopping
   ```

3. **Verify features**
   - Check itinerary generation
   - Verify budget breakdown
   - View hotel recommendations
   - Add/remove activities
   - Regenerate days

## 🚀 Production Deployment

### Backend
1. Set `NODE_ENV=production`
2. Use production MongoDB URI
3. Set secure JWT_SECRET
4. Deploy to Heroku, Railway, or similar
5. Update CORS origins

### Frontend
1. Build: `npm run build`
2. Deploy to Vercel, Netlify, or similar
3. Update `NEXT_PUBLIC_API_URL` to production backend
4. Enable HTTPS

## 📞 Support

For issues or questions:
1. Check the console for error messages
2. Verify all environment variables are set correctly
3. Ensure MongoDB is accessible
4. Check Groq API key is valid

## 📄 License

This project is open source and available under the MIT License.

---

**Happy Planning! ✈️**
