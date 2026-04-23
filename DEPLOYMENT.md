# Render Deployment Guide

## Step-by-Step Deployment Instructions

### 1. Backend Deployment (Render Web Service)

1. Go to https://render.com and sign up / login
2. Click **"New +"** → select **"Web Service"**
3. Connect your GitHub repository:
   - Click "Connect Repository"
   - Search for "LostFound"
   - Select repository: **harshit97212/LostFound**
   - Click "Connect"

4. Configure the Web Service:
   - **Name**: `lostfound-backend`
   - **Environment**: Select **Node**
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Plan**: Free (or Premium if needed)

5. Add Environment Variables:
   - Click "Advanced" → "Add Environment Variable"
   - Add the following:
     - **Key**: `MONGO_URI`
     - **Value**: `mongodb+srv://lostfound:Harshit9721@lostfound.3jwrgyv.mongodb.net/LostFound`
     - **Key**: `JWT_SECRET`
     - **Value**: `Harshit9721` (or your custom secret)
     - **Key**: `NODE_ENV`
     - **Value**: `production`

6. Click **"Create Web Service"**
   - Wait for deployment (2-5 minutes)
   - Once deployed, you'll get a URL like: `https://lostfound-backend.onrender.com`

### 2. Frontend Deployment (Render Static Site)

1. Go to https://render.com
2. Click **"New +"** → select **"Static Site"**
3. Connect your GitHub repository (same as above)

4. Configure the Static Site:
   - **Name**: `lostfound-frontend`
   - **Build Command**: `cd client && npm run build`
   - **Publish Directory**: `client/build`
   - **Plan**: Free

5. Add Environment Variables (if needed):
   - **Key**: `REACT_APP_API_URL`
   - **Value**: `https://lostfound-backend.onrender.com` (your backend URL)

6. Click **"Create Static Site"**
   - Wait for deployment
   - Get URL: `https://lostfound-frontend.onrender.com`

### 3. Update Frontend API URL (if needed)

If the backend URL is different, update `client/src/axios.js`:

```javascript
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

axios.defaults.baseURL = API_URL;

// ... rest of the code
```

Or update `package.json` proxy:
```json
"proxy": "https://lostfound-backend.onrender.com"
```

### 4. Test the Deployed App

1. Open frontend URL: `https://lostfound-frontend.onrender.com`
2. Register a new account
3. Login
4. Try adding/editing/deleting items
5. Check MongoDB Atlas to verify data is stored

### Useful Links

- **GitHub Repository**: https://github.com/harshit97212/LostFound
- **Render Dashboard**: https://dashboard.render.com
- **MongoDB Atlas**: https://cloud.mongodb.com

### Troubleshooting

**Issue**: Backend not connecting to MongoDB
- Check MongoDB URI in Render environment variables
- Ensure IP is whitelisted in MongoDB Atlas (allow 0.0.0.0/0)

**Issue**: Frontend shows 404 for API calls
- Verify backend URL in frontend
- Check CORS settings in `server/server.js`
- Ensure backend is running

**Issue**: Render free tier keeps going to sleep
- Upgrade to paid plan or use uptime monitoring services
- Add cron job to ping the service periodically

## Deployment Links (Once Deployed)

- **Backend API**: https://lostfound-backend.onrender.com/api
- **Frontend URL**: https://lostfound-frontend.onrender.com
