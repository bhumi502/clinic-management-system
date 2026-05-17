const axios = require('axios');

const testAuth = async () => {
    try {
        console.log('Testing Registration...');
        const regRes = await axios.post('http://localhost:5000/api/auth/register', {
            name: 'Test Auth User',
            email: `test_${Date.now()}@example.com`,
            password: 'password123',
            role: 'patient'
        });
        console.log('Registration Success:', regRes.data);

        console.log('Testing Login...');
        const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
            email: regRes.data.email,
            password: 'password123'
        });
        console.log('Login Success:', loginRes.data);

    } catch (err) {
        console.error('Test Failed:');
        if (err.response) {
            console.error('Status:', err.response.status);
            console.error('Data:', err.response.data);
        } else {
            console.error('Message:', err.message);
        }
    }
};

testAuth();
