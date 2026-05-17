const http = require('http');

const testRequest = (data, path) => {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify(data);
        const options = {
            hostname: 'localhost',
            port: 5000,
            path: path,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData),
            },
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => (body += chunk));
            res.on('end', () => {
                resolve({
                    status: res.statusCode,
                    body: body,
                });
            });
        });

        req.on('error', (e) => reject(e));
        req.write(postData);
        req.end();
    });
};

const runTests = async () => {
    try {
        console.log('--- Testing Register ---');
        const regEmail = `test_${Date.now()}@example.com`;
        const regRes = await testRequest({
            name: 'Test Node',
            email: regEmail,
            password: 'password123',
            role: 'patient'
        }, '/api/auth/register');
        console.log('Status:', regRes.status);
        console.log('Body:', regRes.body);

        console.log('\n--- Testing Login ---');
        const loginRes = await testRequest({
            email: regEmail,
            password: 'password123'
        }, '/api/auth/login');
        console.log('Status:', loginRes.status);
        console.log('Body:', loginRes.body);

    } catch (err) {
        console.error('Request failed:', err.message);
    }
};

runTests();
