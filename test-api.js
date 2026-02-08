// API Testing Script
// Run with: node test-api.js

const API_URL = 'http://localhost:3000/api';

// Test data
const testUser = {
    username: 'Test Student',
    email: 'test@example.com',
    password: 'test123',
    grade: 10
};

let authToken = null;

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...(authToken && { 'Authorization': `Bearer ${authToken}` }),
                ...options.headers
            }
        });

        const data = await response.json();
        
        console.log(`\n✅ ${options.method || 'GET'} ${endpoint}`);
        console.log('Status:', response.status);
        console.log('Response:', JSON.stringify(data, null, 2));
        
        return { ok: response.ok, data };
    } catch (error) {
        console.error(`\n❌ ${options.method || 'GET'} ${endpoint}`);
        console.error('Error:', error.message);
        return { ok: false, error: error.message };
    }
}

// Test suite
async function runTests() {
    console.log('🧪 Starting API Tests...\n');
    console.log('=' .repeat(50));

    // 1. Health Check
    console.log('\n📍 Test 1: Health Check');
    await apiCall('/health');

    // 2. Register User
    console.log('\n📍 Test 2: Register User');
    const registerResult = await apiCall('/auth/register', {
        method: 'POST',
        body: JSON.stringify(testUser)
    });

    if (registerResult.ok) {
        authToken = registerResult.data.token;
        console.log('🔑 Token saved for subsequent requests');
    }

    // 3. Login (should fail - user exists)
    console.log('\n📍 Test 3: Register Again (Should Fail)');
    await apiCall('/auth/register', {
        method: 'POST',
        body: JSON.stringify(testUser)
    });

    // 4. Login with correct credentials
    console.log('\n📍 Test 4: Login with Correct Credentials');
    const loginResult = await apiCall('/auth/login', {
        method: 'POST',
        body: JSON.stringify({
            email: testUser.email,
            password: testUser.password
        })
    });

    if (loginResult.ok) {
        authToken = loginResult.data.token;
    }

    // 5. AI Problem Analysis
    console.log('\n📍 Test 5: AI Problem Analysis');
    await apiCall('/ai/analyze-problems', {
        method: 'POST',
        body: JSON.stringify({
            state: 'Tamil Nadu',
            district: 'Tiruppur',
            sdgGoal: 6,
            sdgGoalName: 'Clean Water and Sanitation'
        })
    });

    // 6. AI Milestone Analysis
    console.log('\n📍 Test 6: AI Milestone Analysis');
    await apiCall('/ai/analyze-milestone', {
        method: 'POST',
        body: JSON.stringify({
            milestoneTitle: 'Research & Planning',
            activity: 'I conducted a survey of 50 community members about water quality issues. I analyzed government data on water pollution levels and created a research report with graphs and statistics.',
            problem: 'Water pollution from textile dyeing units'
        })
    });

    // 7. Save Project
    console.log('\n📍 Test 7: Save Project');
    await apiCall('/projects/save', {
        method: 'POST',
        body: JSON.stringify({
            grade: 10,
            sdgGoal: 6,
            state: 'Tamil Nadu',
            district: 'Tiruppur',
            selectedProblem: 'Water pollution from textile dyeing units',
            projectProgress: [
                {
                    milestone: 1,
                    activity: 'Research completed',
                    research: 5,
                    analytical: 4
                }
            ]
        })
    });

    // 8. Get Projects
    console.log('\n📍 Test 8: Get User Projects');
    await apiCall('/projects');

    // 9. AI Career Prediction
    console.log('\n📍 Test 9: AI Career Prediction');
    await apiCall('/ai/career-prediction', {
        method: 'POST',
        body: JSON.stringify({
            skillsProfile: {
                research: 15,
                social: 12,
                creative: 8,
                technical: 10,
                analytical: 14
            },
            problem: 'Water pollution from textile dyeing units',
            sdgGoal: 'Clean Water and Sanitation',
            projectActivities: [
                { milestone: 1, activity: 'Conducted community survey' },
                { milestone: 2, activity: 'Interviewed stakeholders' },
                { milestone: 3, activity: 'Designed water filtration solution' },
                { milestone: 4, activity: 'Built prototype filter' },
                { milestone: 5, activity: 'Measured impact on water quality' }
            ]
        })
    });

    console.log('\n' + '='.repeat(50));
    console.log('🎉 All tests completed!\n');
}

// Check if fetch is available (Node 18+)
if (typeof fetch === 'undefined') {
    console.log('⚠️  This script requires Node.js 18+ with native fetch support');
    console.log('Or install node-fetch: npm install node-fetch');
    process.exit(1);
}

// Run tests
runTests().catch(console.error);
