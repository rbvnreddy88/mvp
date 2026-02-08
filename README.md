# SDG Student Impact Platform - Full Stack Application

A complete full-stack web application that helps students identify and solve real-world problems aligned with UN Sustainable Development Goals (SDGs), with AI-powered problem analysis and career guidance.

## 🎯 Features

### ✅ Authentication System
- User registration and login
- JWT-based authentication
- Demo mode for testing without account
- Secure password hashing with bcrypt

### 🤖 AI Integration
- **Problem Analysis**: AI identifies local problems based on SDG goal, location, and current data
- **Milestone Feedback**: AI analyzes student activities and provides skill assessment
- **Career Guidance**: AI-powered career path recommendations based on demonstrated skills

### 📊 Core Features
- Select from 17 UN SDG Goals
- Location-based problem identification (Indian states and districts)
- Project milestone tracking (5 milestones)
- Progress visualization
- Skill analysis across 5 dimensions (research, social, creative, technical, analytical)
- Career path prediction with personalized recommendations

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express
- **Google Gemini AI** (Free AI API)
- **JWT** for authentication
- **bcrypt** for password hashing
- **CORS** enabled

### Frontend
- **HTML5, CSS3, JavaScript**
- **Tailwind CSS** for styling
- **Responsive design**
- **Single Page Application** (SPA) architecture

## 📁 Project Structure

```
project/
├── server.js              # Backend server
├── package.json           # Node dependencies
├── .env.example          # Environment variables template
├── public/               # Frontend files
│   ├── index.html        # Main application
│   ├── login.html        # Login/Register page
│   └── logo.jpg          # Application logo
└── README.md            # This file
```

## 🚀 Setup Instructions

### 1. Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Google Gemini API key (free from https://makersuite.google.com/app/apikey)

### 2. Installation

```bash
# Install dependencies
npm install

# Or using yarn
yarn install
```

### 3. Environment Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Edit `.env` file and add your configurations:
```env
PORT=3000
JWT_SECRET=your-random-secret-key-here
GEMINI_API_KEY=your-gemini-api-key-here
```

**To get your FREE Gemini API key:**
1. Go to https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy and paste into `.env` file

### 4. Run the Application

```bash
# Start the backend server
npm start

# Or for development with auto-reload
npm run dev
```

The server will start on `http://localhost:3000`

### 5. Access the Application

1. Open your browser and go to: `http://localhost:3000/login.html`
2. Register a new account or use demo mode
3. Start creating your SDG impact project!

## 🔧 Configuration

### Change Backend URL for Deployment

When deploying to production, update the `API_URL` in both frontend files:

**In `public/index.html` (line 20):**
```javascript
const API_URL = 'https://your-backend-url.com/api';
```

**In `public/login.html` (line 173):**
```javascript
const API_URL = 'https://your-backend-url.com/api';
```

### CORS Settings

Update `ALLOWED_ORIGINS` in `.env` for your frontend domain:
```env
ALLOWED_ORIGINS=https://your-frontend-url.com,https://narasimhaaisolution.netlify.app
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### AI Features (Requires Authentication)
- `POST /api/ai/analyze-problems` - Analyze local problems
- `POST /api/ai/analyze-milestone` - Analyze milestone activity
- `POST /api/ai/career-prediction` - Generate career predictions

### Projects (Requires Authentication)
- `POST /api/projects/save` - Save project
- `GET /api/projects` - Get user's projects
- `GET /api/projects/:id` - Get single project

### Health Check
- `GET /api/health` - Server health status

## 🎨 Customization

### Adding More Indian States/Districts

Edit the `indianStates` object in `public/index.html`:

```javascript
const indianStates = {
    "Your State": ["District 1", "District 2", "District 3"],
    // ... more states
};
```

### Modifying SDG Goals

Edit the `sdgGoals` array in `public/index.html` to customize goals, icons, or colors.

### Changing UI Theme

The application uses Tailwind CSS. Modify the gradient colors in the CSS:

```css
.gradient-bg {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

## 🔐 Security Notes

### For Production Deployment:

1. **Change JWT Secret**: Use a strong, random secret key
2. **Use HTTPS**: Never use HTTP in production
3. **Environment Variables**: Never commit `.env` file to git
4. **Database**: Replace in-memory storage with MongoDB/PostgreSQL
5. **Rate Limiting**: Add rate limiting to API endpoints
6. **Input Validation**: Add robust input validation
7. **API Key Security**: Store API keys securely (environment variables, secrets manager)

## 🚀 Deployment

### Backend Deployment (Recommended Platforms)

#### Render.com (Free)
1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Add environment variables
5. Deploy

#### Railway.app (Free tier)
1. Connect GitHub repository
2. Add environment variables
3. Deploy automatically

### Frontend Deployment

#### Netlify (Recommended)
1. Drag and drop `public` folder to Netlify
2. Or connect GitHub repository
3. Update `API_URL` to your backend URL

#### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in project directory
3. Follow prompts

## 🐛 Troubleshooting

### "API call failed" error
- Check if backend server is running
- Verify `API_URL` matches your backend URL
- Check browser console for CORS errors

### "Invalid or expired token"
- Clear browser localStorage
- Login again

### AI features not working
- Verify `GEMINI_API_KEY` is set correctly in `.env`
- Check API key quota at https://makersuite.google.com
- Try demo mode to test without AI

### Cannot connect to backend
- Ensure backend is running on correct port
- Check firewall settings
- Verify CORS settings in backend

## 📝 Development Roadmap

- [ ] Add MongoDB/PostgreSQL database
- [ ] Email verification for registration
- [ ] Password reset functionality
- [ ] Admin dashboard
- [ ] Export project reports as PDF
- [ ] Social sharing features
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Real-time collaboration
- [ ] Integration with more AI models

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - Feel free to use this project for educational purposes.

## 🆘 Support

For issues or questions:
- Open an issue on GitHub
- Contact: [your-email@example.com]

## 🙏 Acknowledgments

- UN Sustainable Development Goals
- Google Gemini AI
- Tailwind CSS
- Express.js community

---

**Built with ❤️ for students making a positive impact on the world**
