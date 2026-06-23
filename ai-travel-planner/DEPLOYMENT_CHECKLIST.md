# AI Travel Planner - Deployment Checklist ✅

Use this checklist to ensure your application is production-ready before deployment.

## Pre-Deployment Setup

### Backend Configuration
- [ ] `.env` file created with all required variables
- [ ] `GEMINI_API_KEY` set and validated
- [ ] `MONGO_URI` points to MongoDB Atlas cluster
- [ ] `JWT_SECRET` is a strong random string (min 32 characters)
- [ ] `NODE_ENV` set to "production"
- [ ] `PORT` is set to 5000 or your preference
- [ ] All dependencies installed: `npm install`
- [ ] No `console.log()` statements with sensitive data

### Frontend Configuration
- [ ] `.env.local` file created with `NEXT_PUBLIC_API_URL`
- [ ] `NEXT_PUBLIC_API_URL` points to correct backend URL
- [ ] All dependencies installed: `npm install`
- [ ] Build succeeds: `npm run build`
- [ ] No hardcoded API URLs in source code
- [ ] Authentication context properly configured

### Database
- [ ] MongoDB Atlas cluster created
- [ ] Database user created with strong password
- [ ] IP whitelist configured (Render IP ranges)
- [ ] Connection string tested locally
- [ ] Backup strategy in place

### API Keys & Secrets
- [ ] Google Gemini API key obtained from https://ai.google.dev
- [ ] Gemini API has sufficient quota
- [ ] JWT_SECRET is cryptographically secure
- [ ] All keys stored in environment variables, never in code
- [ ] No keys exposed in GitHub commits

## Code Quality Checks

### Backend
- [ ] All routes have proper error handling
- [ ] Authentication middleware on protected routes
- [ ] Input validation on all endpoints
- [ ] No SQL injection vulnerabilities
- [ ] CORS configured properly
- [ ] Rate limiting considered
- [ ] Logging implemented

### Frontend
- [ ] TypeScript compilation succeeds with no errors
- [ ] All API calls have proper error handling
- [ ] Loading states implemented
- [ ] Authentication redirects working
- [ ] Responsive design tested on mobile
- [ ] Toast notifications displaying correctly
- [ ] No console errors or warnings

### Security
- [ ] Passwords hashed with bcryptjs (10 salt rounds)
- [ ] JWT expiration set (7 days)
- [ ] HTTPS enforced on production
- [ ] CORS whitelist configured
- [ ] User data isolation verified
- [ ] No hardcoded credentials
- [ ] Dependencies checked for vulnerabilities

## Testing Checklist

### Functional Tests
- [ ] User registration works
- [ ] User login works
- [ ] JWT token generation and validation
- [ ] Trip creation with AI generation
- [ ] Weather-aware packing list displays
- [ ] Budget breakdown calculated correctly
- [ ] Hotel recommendations show
- [ ] Activities can be added/removed
- [ ] Days can be regenerated
- [ ] Packing items can be toggled
- [ ] Multi-user data isolation verified

### API Tests
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"pass123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"pass123"}'

# Create Trip (use token from login)
curl -X POST http://localhost:5000/api/trips \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"destination":"Paris","durationDays":5,"budgetTier":"Medium","interests":["Art","Food"]}'

# Get Trips
curl -X GET http://localhost:5000/api/trips \
  -H "Authorization: Bearer <TOKEN>"
```

### Performance Tests
- [ ] Backend response time < 5 seconds for trip creation
- [ ] Frontend load time < 3 seconds
- [ ] Database queries optimized with indexes
- [ ] No memory leaks in long sessions

### Browser Compatibility
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile Safari
- [ ] Chrome Mobile

## Render Deployment (Backend)

### Create Service
- [ ] Sign up at https://render.com
- [ ] Create new Web Service
- [ ] Connect GitHub repository
- [ ] Select backend folder as root

### Configure
- [ ] Runtime: Node
- [ ] Build command: `npm install`
- [ ] Start command: `node server.js`
- [ ] Environment variables set:
  - [ ] `MONGO_URI`
  - [ ] `JWT_SECRET`
  - [ ] `GEMINI_API_KEY`
  - [ ] `NODE_ENV=production`

### Verify
- [ ] Service deployed successfully
- [ ] Health check endpoint responds
- [ ] No startup errors in logs
- [ ] Database connection working
- [ ] Record backend URL: `https://your-service.onrender.com`

## Vercel Deployment (Frontend)

### Create Project
- [ ] Sign up at https://vercel.com
- [ ] Import from GitHub
- [ ] Select frontend folder (if in monorepo)

### Configure
- [ ] Environment variables set:
  - [ ] `NEXT_PUBLIC_API_URL` → Render backend URL
- [ ] Build settings correct
- [ ] Root directory set to `frontend/` if needed

### Verify
- [ ] Build succeeds
- [ ] Deployment completes
- [ ] Frontend loads at provided URL
- [ ] API calls to backend work
- [ ] Record frontend URL: `https://your-project.vercel.app`

## Post-Deployment Verification

### Connectivity
- [ ] Frontend loads without errors
- [ ] User can register
- [ ] User can login
- [ ] Trip creation works
- [ ] AI generation completes successfully
- [ ] Packing list displays all categories
- [ ] All interactive features work

### Performance
- [ ] Page load time acceptable
- [ ] API response times reasonable
- [ ] No timeout errors
- [ ] Database queries fast

### Monitoring
- [ ] Set up error logging (Sentry, LogRocket)
- [ ] Monitor API usage
- [ ] Track Gemini API costs
- [ ] Set up uptime monitoring

### Documentation
- [ ] README.md updated with deployment URLs
- [ ] SETUP.md updated with environment variables
- [ ] API documentation current
- [ ] Deployment process documented

## Ongoing Maintenance

### Regular Checks (Weekly)
- [ ] Backend logs checked for errors
- [ ] No unexpected API failures
- [ ] Database performing well
- [ ] Gemini API quota sufficient

### Regular Checks (Monthly)
- [ ] Dependency security updates
- [ ] Database backups verified
- [ ] Performance metrics reviewed
- [ ] User feedback addressed

### Regular Checks (Quarterly)
- [ ] Full security audit
- [ ] Load testing performed
- [ ] Disaster recovery plan tested
- [ ] Documentation updated

## Troubleshooting

### If Frontend Won't Connect to Backend
1. Check `NEXT_PUBLIC_API_URL` in Vercel environment variables
2. Verify Render backend is running: Check service logs
3. CORS might be blocking: Check backend CORS configuration
4. Network firewall: Check if ports are open

### If Gemini API Fails
1. Verify API key is valid in Render environment variables
2. Check Gemini API console for quota issues
3. Enable Generative AI API in Google Cloud Console
4. Exponential backoff should handle rate limits automatically

### If MongoDB Connection Fails
1. Verify connection string is correct
2. Check IP whitelist in MongoDB Atlas includes Render IPs
3. Verify database user password
4. Check network connectivity from Render to MongoDB

### If Deployment Fails
1. Check build logs for errors
2. Verify all environment variables are set
3. Check Node version compatibility (v18+)
4. Test locally first before deploying

## Final Sign-Off

- [ ] All tests passed
- [ ] Code reviewed
- [ ] Security audit complete
- [ ] Performance acceptable
- [ ] Documentation complete
- [ ] Team informed of URLs
- [ ] Monitoring configured
- [ ] Backup plan in place
- [ ] Ready for production ✅

---

**Deployment Date**: _______________

**Deployed By**: _______________

**Notes**: ________________________________________________________

________________________________________________________
