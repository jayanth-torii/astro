const http = require('http');

const data = JSON.stringify({
  toolName: 'test-tool',
  prompt: 'test prompt',
  response: 'test response'
});

const req = http.request({
  hostname: 'localhost',
  port: 5000,
  path: '/api/ai',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length,
    'Authorization': 'Bearer test-token' // Auth middleware will probably reject 'test-token' unless we have a real one or it doesn't fail if fake? Wait, authMiddleware verifies with JWT.
  }
}, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => console.log('Status:', res.statusCode, 'Body:', body));
});

req.on('error', (e) => console.error(e));
req.write(data);
req.end();
