const express = require('express');
const cors = require('cors');
const Log = require('./logger');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  Log('backend', 'info', 'middleware', `${req.method} ${req.originalUrl} called`);
  next();
});

app.get('/test', (req, res) => {
  Log('backend', 'info', 'route', 'GET /test request received');
  res.json({ message: 'Server working' });
  Log('backend', 'debug', 'route', 'GET /test response sent successfully');
});

app.post('/test', (req, res) => {
  try {
    Log('backend', 'info', 'route', `POST /test request received with body: ${JSON.stringify(req.body)}`);
    res.json(req.body);
    Log('backend', 'debug', 'route', 'POST /test response sent successfully');
  } catch (error) {
    Log('backend', 'error', 'route', 'POST /test failed');

    if (!res.headersSent) {
      res.status(500).json({ error: 'Something went wrong' });
    }
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
