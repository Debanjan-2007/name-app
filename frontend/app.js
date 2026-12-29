const express = require('express');
const path = require('path');

const app = express();
const publicDirectory = path.join(__dirname, 'public');
const backendUrl = (process.env.BACKEND_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

app.get('/api', async (_request, response) => {
  try {
    const backendResponse = await fetch(`${backendUrl}/api`);
    const body = await backendResponse.text();

    response
      .status(backendResponse.status)
      .set('content-type', backendResponse.headers.get('content-type') || 'application/json')
      .send(body);
  } catch (error) {
    console.error('Unable to reach the backend API:', error);
    response.status(502).json({ error: 'Unable to reach the backend API' });
  }
});

app.use(express.static(publicDirectory));

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => {
    console.log(`Frontend server listening on port ${port}`);
  });
}

module.exports = app;