const axios = require('axios');

const testSignup = async () => {
    try {
        const response = await axios.post('http://127.0.0.1:5000/api/auth/register', {
            name: 'Test User',
            email: 'test@example.com',
            password: 'password123',
            role: 'patient'
        });
        console.log('✅ Signup successful:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('❌ Signup failed:', error.response?.data || error.message);
    }
};

testSignup();
