const http = require('http');

const loginData = JSON.stringify({
  email: 'test@example.com', // Let's see if this user exists or we can just try hitting it
  password: 'password123'
});

const req = http.request({
  hostname: 'localhost',
  port: 5000,
  path: '/api/auth/login',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': loginData.length
  }
}, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => console.log('Login Status:', res.statusCode, 'Body:', body));
});

req.write(loginData);
req.end();
