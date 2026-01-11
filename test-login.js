// Test login endpoint
async function testLogin() {
    console.log('Testing login endpoint...');

    try {
        const response = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: 'admin',
                password: 'admin'
            })
        });

        console.log('Status:', response.status);
        console.log('Status Text:', response.statusText);

        const data = await response.json();
        console.log('Response:', JSON.stringify(data, null, 2));

        const cookies = response.headers.get('set-cookie');
        console.log('Cookies:', cookies);

    } catch (error) {
        console.error('Error:', error.message);
    }
}

testLogin();
