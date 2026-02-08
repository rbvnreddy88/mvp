const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Initialize Gemini AI (Free API)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'YOUR_GEMINI_API_KEY');

// In-memory database (replace with MongoDB/PostgreSQL in production)
const users = [];
const projects = [];

// ==================== AUTHENTICATION ROUTES ====================

// Register
app.post('/api/auth/register', async (req, res) => {
    try {
        const { username, email, password, grade } = req.body;

        // Validation
        if (!username || !email || !password || !grade) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        // Check if user exists
        const existingUser = users.find(u => u.email === email);
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = {
            id: users.length + 1,
            username,
            email,
            password: hashedPassword,
            grade,
            createdAt: new Date()
        };

        users.push(user);

        // Generate token
        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                grade: user.grade
            }
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Registration failed' });
    }
});

// Login
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        // Find user
        const user = users.find(u => u.email === email);
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Check password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Generate token
        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                grade: user.grade
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// ==================== MIDDLEWARE ====================

// Verify JWT Token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
};

// ==================== AI ROUTES ====================

// Analyze problems using Gemini AI
app.post('/api/ai/analyze-problems', authenticateToken, async (req, res) => {
    try {
        const { state, district, sdgGoal, sdgGoalName } = req.body;

        // Check if GEMINI_API_KEY is set
        if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your-gemini-api-key-here' || process.env.GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY') {
            console.log('⚠️  GEMINI_API_KEY not set - using demo data');
            // Return demo problems instead
            const demoProblems = [
                `Lack of proper waste management infrastructure in ${district}, leading to pollution and health hazards for local communities`,
                `Limited access to clean drinking water and sanitation facilities in rural areas of ${district}, affecting student health and school attendance`,
                `Inadequate skill development programs for youth in ${district}, creating gaps between education and employment opportunities`
            ];
            return res.json({ problems: demoProblems, demo: true });
        }

        // Create AI prompt
        const prompt = `You are an expert in sustainable development and local community issues.
        
Given the following information:
- Location: ${district}, ${state}, India
- SDG Goal: Goal ${sdgGoal} - ${sdgGoalName}

Analyze and identify 3 specific, real-world problems in this location related to this SDG goal. 
For each problem:
1. Be specific to the location and current challenges
2. Make it actionable for students (Grade 6-12)
3. Include recent data or context if available

Format your response as a JSON array with exactly 3 problems:
[
  "Problem 1 description",
  "Problem 2 description",
  "Problem 3 description"
]

Return ONLY the JSON array, nothing else.`;

        // Call Gemini AI
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Parse JSON response
        let problems;
        try {
            // Extract JSON from response
            const jsonMatch = text.match(/\[[\s\S]*\]/);
            problems = JSON.parse(jsonMatch[0]);
        } catch (parseError) {
            // Fallback: split by newlines if JSON parsing fails
            problems = text.split('\n')
                .filter(line => line.trim() && !line.includes('[') && !line.includes(']'))
                .map(line => line.replace(/^[\d\-\*\."]+\s*/, '').trim())
                .filter(line => line.length > 20)
                .slice(0, 3);
        }

        res.json({ problems });
    } catch (error) {
        console.error('AI Analysis error:', error);
        // Return demo problems as fallback
        const { district } = req.body;
        const demoProblems = [
            `Lack of proper waste management infrastructure in ${district || 'the area'}, leading to pollution and health hazards`,
            `Limited access to clean drinking water and sanitation facilities affecting local communities`,
            `Inadequate skill development programs creating gaps between education and employment`
        ];
        res.json({ problems: demoProblems, demo: true, error: error.message });
    }
});

// Analyze milestone activity
app.post('/api/ai/analyze-milestone', authenticateToken, async (req, res) => {
    try {
        const { milestoneTitle, activity, problem } = req.body;

        // Check if API key is set
        if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your-gemini-api-key-here' || process.env.GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY') {
            // Return demo analysis
            const demoAnalysis = {
                research: 4,
                social: 3,
                creative: 4,
                technical: 3,
                analytical: 4,
                feedback: "Great work on this milestone! Your activity shows strong research and problem-solving skills. Keep up the excellent effort in documenting your progress."
            };
            return res.json(demoAnalysis);
        }

        const prompt = `Analyze this student's project milestone activity and identify the skills demonstrated.

Milestone: ${milestoneTitle}
Problem being solved: ${problem}
Student's activity: ${activity}

Identify which of these skills are demonstrated (and to what degree 0-5):
- research: Research and analytical skills
- social: Communication and community engagement
- creative: Creative problem-solving and innovation
- technical: Technical and implementation skills
- analytical: Data analysis and measurement skills

Return ONLY a JSON object in this format:
{
  "research": 0-5,
  "social": 0-5,
  "creative": 0-5,
  "technical": 0-5,
  "analytical": 0-5,
  "feedback": "Brief encouraging feedback for the student (2-3 sentences)"
}`;

        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Parse JSON response
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        const analysis = JSON.parse(jsonMatch[0]);

        res.json(analysis);
    } catch (error) {
        console.error('Milestone analysis error:', error);
        // Return demo analysis as fallback
        const demoAnalysis = {
            research: 4,
            social: 3,
            creative: 4,
            technical: 3,
            analytical: 4,
            feedback: "Your effort on this milestone is commendable! Continue building on these skills for your project success."
        };
        res.json(demoAnalysis);
    }
});

// Generate career predictions
app.post('/api/ai/career-prediction', authenticateToken, async (req, res) => {
    try {
        const { skillsProfile, problem, sdgGoal, projectActivities } = req.body;

        // Check if API key is set
        if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your-gemini-api-key-here' || process.env.GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY') {
            // Return demo career paths
            const demoCareerPaths = [
                {
                    field: "Environmental Science & Sustainability",
                    icon: "🌱",
                    matchReason: "Your project work demonstrates strong analytical skills and passion for solving environmental challenges, making you an excellent fit for sustainability careers.",
                    roles: ["Environmental Consultant", "Sustainability Manager", "Climate Change Analyst"],
                    nextSteps: ["Study Environmental Science or Related Field", "Join Environmental Organizations", "Pursue Certifications in Sustainability"],
                    matchPercentage: 95
                },
                {
                    field: "Social Work & Community Development",
                    icon: "🤝",
                    matchReason: "Your community engagement activities show excellent social skills and dedication to making a positive impact on society.",
                    roles: ["Community Development Officer", "NGO Program Manager", "Social Impact Consultant"],
                    nextSteps: ["Study Social Work or Sociology", "Volunteer with Local NGOs", "Develop Project Management Skills"],
                    matchPercentage: 90
                },
                {
                    field: "Research & Data Analysis",
                    icon: "📊",
                    matchReason: "Your research and analytical capabilities demonstrated through problem analysis align perfectly with careers in data-driven fields.",
                    roles: ["Research Analyst", "Data Scientist", "Policy Researcher"],
                    nextSteps: ["Learn Data Analysis Tools", "Study Statistics or Research Methods", "Build Portfolio of Research Projects"],
                    matchPercentage: 88
                }
            ];
            return res.json({ careerPaths: demoCareerPaths });
        }

        const prompt = `Based on a student's project work, provide career guidance.

Skills Profile:
${JSON.stringify(skillsProfile, null, 2)}

Project Focus: ${problem}
SDG Goal: ${sdgGoal}

Activities completed:
${projectActivities.map((a, i) => `${i + 1}. ${a.milestone}: ${a.activity}`).join('\n')}

Provide 3 career path recommendations that match their demonstrated skills. For each path:
1. Career field name
2. Why it matches their skills
3. 3 specific job roles they could pursue
4. Next steps for that career path

Return a JSON array with this structure:
[
  {
    "field": "Career Field Name",
    "icon": "emoji",
    "matchReason": "Why this matches their skills",
    "roles": ["Role 1", "Role 2", "Role 3"],
    "nextSteps": ["Step 1", "Step 2", "Step 3"],
    "matchPercentage": 85-100
  }
]

Order by best match. Return ONLY the JSON array.`;

        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Parse JSON response
        const jsonMatch = text.match(/\[[\s\S]*\]/);
        const careerPaths = JSON.parse(jsonMatch[0]);

        res.json({ careerPaths });
    } catch (error) {
        console.error('Career prediction error:', error);
        // Return demo career paths as fallback
        const demoCareerPaths = [
            {
                field: "Environmental Science & Sustainability",
                icon: "🌱",
                matchReason: "Your project demonstrates dedication to solving real-world problems and creating positive change.",
                roles: ["Environmental Consultant", "Sustainability Manager", "Green Technology Specialist"],
                nextSteps: ["Study Environmental Science", "Join Environmental Clubs", "Build Sustainability Portfolio"],
                matchPercentage: 92
            },
            {
                field: "Social Innovation & Development",
                icon: "🤝",
                matchReason: "Your community engagement skills show potential for careers focused on social impact.",
                roles: ["Social Entrepreneur", "Community Development Manager", "Impact Analyst"],
                nextSteps: ["Learn Project Management", "Volunteer with NGOs", "Study Social Sciences"],
                matchPercentage: 88
            },
            {
                field: "Research & Analysis",
                icon: "📊",
                matchReason: "Your analytical approach to problem-solving aligns well with research-oriented careers.",
                roles: ["Research Analyst", "Policy Researcher", "Data Scientist"],
                nextSteps: ["Develop Research Skills", "Learn Data Analysis", "Pursue Higher Education"],
                matchPercentage: 85
            }
        ];
        res.json({ careerPaths: demoCareerPaths });
    }
});

// ==================== PROJECT ROUTES ====================

// Save project
app.post('/api/projects/save', authenticateToken, async (req, res) => {
    try {
        const project = {
            id: projects.length + 1,
            userId: req.user.id,
            ...req.body,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        projects.push(project);
        res.json({ message: 'Project saved', project });
    } catch (error) {
        console.error('Save project error:', error);
        res.status(500).json({ error: 'Failed to save project' });
    }
});

// Get user's projects
app.get('/api/projects', authenticateToken, async (req, res) => {
    try {
        const userProjects = projects.filter(p => p.userId === req.user.id);
        res.json({ projects: userProjects });
    } catch (error) {
        console.error('Get projects error:', error);
        res.status(500).json({ error: 'Failed to fetch projects' });
    }
});

// Get single project
app.get('/api/projects/:id', authenticateToken, async (req, res) => {
    try {
        const project = projects.find(p => p.id === parseInt(req.params.id) && p.userId === req.user.id);
        if (!project) {
            return res.status(404).json({ error: 'Project not found' });
        }
        res.json({ project });
    } catch (error) {
        console.error('Get project error:', error);
        res.status(500).json({ error: 'Failed to fetch project' });
    }
});

// ==================== HEALTH CHECK ====================

app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'SDG Student Impact Platform API is running',
        timestamp: new Date()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📍 API endpoint: http://localhost:${PORT}`);
    console.log(`🔑 Make sure to set GEMINI_API_KEY in .env file`);
});