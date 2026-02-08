# 🚀 Quick Start Guide

## Get Running in 5 Minutes!

### Step 1: Get Your Free AI API Key (2 minutes)

1. Go to: **https://makersuite.google.com/app/apikey**
2. Sign in with your Google account
3. Click "**Create API Key**"
4. Copy the key (looks like: `AIzaSyC...`)

### Step 2: Setup (2 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Create .env file
cp .env.example .env

# 3. Edit .env and paste your API key
# Change this line:
GEMINI_API_KEY=your-gemini-api-key-here
# To:
GEMINI_API_KEY=AIzaSyC...  (your actual key)
```

### Step 3: Run (1 minute)

```bash
# Start the server
npm start
```

You should see:
```
🚀 Server running on port 3000
📍 API endpoint: http://localhost:3000
🔑 Make sure to set GEMINI_API_KEY in .env file
```

### Step 4: Use the App

1. Open browser: **http://localhost:3000/login.html**
2. Click "**Register**" tab
3. Fill in details:
   - Username: Your name
   - Email: test@example.com
   - Grade: Pick your grade
   - Password: test123
4. Click "**Create Account**"
5. You're in! 🎉

## OR Use Demo Mode

1. Open: **http://localhost:3000/login.html**
2. Click "**Continue without login →**"
3. Try all features without AI (uses pre-set data)

## 🎯 What to Try

1. **Select a Grade** → Choose your grade (6-12)
2. **Pick an SDG Goal** → Choose what you care about
3. **Select Location** → Pick your state and district
4. **Analyze Problems** → AI finds real local problems
5. **Track Your Project** → Complete 5 milestones
6. **Get Career Guidance** → AI suggests career paths

## 🐛 Issues?

### Backend won't start?
```bash
# Make sure Node.js is installed
node --version

# Should show v14 or higher
```

### Can't access the app?
- Check if server is running
- Try: http://localhost:3000/login.html
- Check terminal for errors

### AI not working?
- Double-check your Gemini API key in `.env`
- Make sure there are no spaces around the `=`
- Try demo mode instead

## 📁 Files You Need

```
✅ server.js          - Backend server
✅ package.json       - Dependencies
✅ .env              - Your API key (create this!)
✅ public/login.html  - Login page
✅ public/index.html  - Main app
✅ public/logo.jpg    - Logo
```

## 🔑 Important URLs

- **Login/Register**: http://localhost:3000/login.html
- **Main App**: http://localhost:3000/index.html
- **API Health**: http://localhost:3000/api/health

## 💡 Tips

1. **Test with Demo Mode first** - No API key needed
2. **Register with real email** - You might want to recover later
3. **Save your .env file** - Don't commit to GitHub!
4. **Use Chrome/Firefox** - Best compatibility

## 🎓 First Time Using It?

**Recommended Flow:**
1. Use **Demo Mode** to understand the app
2. Get your **Gemini API key**
3. **Register** a real account
4. Try the **AI features**

## 🚀 Ready to Deploy?

See **README.md** for deployment instructions to:
- Render.com (Backend)
- Netlify (Frontend)
- Railway.app
- Vercel

---

**Need Help?** Check the full README.md for detailed documentation!
