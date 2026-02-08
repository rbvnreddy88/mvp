# 🚀 Deployment Guide

## Option 1: Render.com (Recommended - FREE)

### Backend Deployment on Render

1. **Create Account**
   - Go to https://render.com
   - Sign up with GitHub

2. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Or use "Deploy from Git URL"

3. **Configure Service**
   ```
   Name: sdg-student-backend
   Environment: Node
   Build Command: npm install
   Start Command: npm start
   ```

4. **Add Environment Variables**
   - Click "Environment" tab
   - Add these variables:
   ```
   JWT_SECRET=your-random-secret-here
   GEMINI_API_KEY=your-gemini-api-key
   NODE_ENV=production
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait 2-3 minutes for deployment
   - Copy your backend URL (e.g., https://sdg-student-backend.onrender.com)

### Frontend Deployment on Netlify

1. **Prepare Frontend**
   - Update `API_URL` in both files:
   ```javascript
   // In public/index.html and public/login.html
   const API_URL = 'https://your-backend-url.onrender.com/api';
   ```

2. **Deploy to Netlify**
   - Go to https://netlify.com
   - Drag and drop the `public` folder
   - Or connect GitHub repository

3. **Configure**
   - Site settings → Build & Deploy
   - Publish directory: `public`

4. **Done!**
   - Your app is live at: https://your-app.netlify.app

---

## Option 2: Railway.app (FREE tier)

### Backend on Railway

1. **Create Account**
   - Go to https://railway.app
   - Sign up with GitHub

2. **Deploy**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Environment Variables**
   - Click on the service
   - Go to "Variables" tab
   - Add:
   ```
   GEMINI_API_KEY=your-key
   JWT_SECRET=your-secret
   ```

4. **Custom Domain** (Optional)
   - Settings → Domains
   - Add custom domain or use Railway subdomain

---

## Option 3: Vercel (Frontend) + Render (Backend)

### Frontend on Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   cd public
   vercel
   ```

3. **Follow prompts**
   - Link to existing project or create new
   - Set build settings if prompted

---

## Option 4: Heroku (If you have credits)

### Backend on Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login and Create App**
   ```bash
   heroku login
   heroku create sdg-student-backend
   ```

3. **Set Environment Variables**
   ```bash
   heroku config:set GEMINI_API_KEY=your-key
   heroku config:set JWT_SECRET=your-secret
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

---

## 🔧 Post-Deployment Checklist

### Backend
- [ ] Server starts without errors
- [ ] Health endpoint works: `/api/health`
- [ ] Environment variables are set
- [ ] CORS is configured for your frontend domain

### Frontend
- [ ] `API_URL` points to correct backend
- [ ] Login/Register works
- [ ] AI features work
- [ ] All pages load correctly

### Testing
- [ ] Register new account
- [ ] Login works
- [ ] Create a project
- [ ] AI analysis works
- [ ] Career prediction works

---

## 🌐 Custom Domain Setup

### For Netlify Frontend
1. Go to Site settings → Domain management
2. Add custom domain
3. Update DNS records with your domain provider

### For Render Backend
1. Go to Settings → Custom Domain
2. Add your domain
3. Update DNS CNAME record

---

## 📊 Monitoring & Logs

### Render
- Dashboard → Select service → Logs
- View real-time logs and errors

### Netlify
- Site → Deploys → Deploy log
- Functions → Function logs

### Railway
- Service → Logs tab
- Real-time log streaming

---

## 🔐 Security Best Practices

1. **Never commit `.env` to GitHub**
   ```bash
   # Already in .gitignore
   .env
   ```

2. **Use strong JWT secrets**
   ```bash
   # Generate random secret
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

3. **Enable HTTPS only** (All platforms do this by default)

4. **Set CORS properly**
   ```javascript
   // In server.js - Update ALLOWED_ORIGINS
   const allowedOrigins = [
     'https://your-frontend.netlify.app',
     'https://your-custom-domain.com'
   ];
   ```

---

## 💰 Cost Estimate

### Free Tier Limits

**Render (Backend)**
- ✅ Free forever
- 512 MB RAM
- Sleeps after 15 min inactivity
- 750 hours/month

**Netlify (Frontend)**
- ✅ Free forever
- 100 GB bandwidth/month
- Unlimited sites

**Railway (Backend)**
- ✅ $5 free credit/month
- Pay-as-you-go after

**Gemini AI**
- ✅ Free tier: 60 requests/minute
- Plenty for student projects

**Total: $0/month for moderate usage! 🎉**

---

## 🚨 Troubleshooting Deployment

### "Application Error" on Backend
```bash
# Check logs on Render/Railway
# Common issues:
- Missing environment variables
- Wrong start command
- Port not set correctly
```

### Frontend can't connect to Backend
```bash
# Check:
1. CORS settings in backend
2. API_URL in frontend is correct
3. Backend is actually running
4. Try in incognito mode (clear cache)
```

### AI Features Not Working
```bash
# Check:
1. GEMINI_API_KEY is set correctly
2. API key is valid
3. Check API quota at makersuite.google.com
4. Try demo mode to test
```

---

## 📞 Support

### Platform Support
- Render: https://render.com/docs
- Netlify: https://docs.netlify.com
- Railway: https://docs.railway.app
- Vercel: https://vercel.com/docs

### Issues?
- Check logs first
- Verify environment variables
- Test locally first
- Check CORS settings

---

**🎉 Congratulations on deploying your app!**
