const axios = require('axios');

const testAuthFlow = async () => {
    const uniqueEmail = `test_${Date.now()}@example.com`;
    const password = 'Password123!';

    try {
        console.log('--- Phase 1: Registration ---');
        console.log(`Email: ${uniqueEmail}`);
        
        const regRes = await axios.post('http://localhost:5000/api/auth/register', {
            name: 'Auth Flow Test',
            email: uniqueEmail,
            password: password,
            role: 'patient'
        });
        
        console.log('Register Status:', regRes.status);
        console.log('Register Data:', regRes.data);

        console.log('\n--- Phase 2: Login ---');
        const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
            email: uniqueEmail,
            password: password
        });
        
        console.log('Login Status:', loginRes.status);
        console.log('Login Data:', loginRes.data);

        console.log('\n--- Phase 3: Verify Token ---');
        if (loginRes.data.token) {
            console.log('Success: Token received');
        } else {
            console.log('Failure: No token received');
        }

    } catch (err) {
        console.error('\n--- Auth Flow Failed ---');
        if (err.response) {
            console.error('Status:', err.response.status);
            console.error('Data:', JSON.stringify(err.response.data, null, 2));
        } else {
            console.error('Error Message:', err.message);
        }
    }
};

testAuthFlow();
