const express = require('express');
const app = express();
const port = process.env.PORT || 3001;

// Middleware to parse JSON
app.use(express.json());

// Basic route
app.get('/', (req, res) => {
  res.send('Seamly2D Web App backend');
});

// Start server
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
