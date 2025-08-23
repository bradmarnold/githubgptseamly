import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Seamly2D Web Backend is running' });
});

// Pattern file operations will be added here
app.get('/api/patterns', (req, res) => {
  res.json({ patterns: [] });
});

// Measurements file operations will be added here
app.get('/api/measurements', (req, res) => {
  res.json({ measurements: [] });
});

app.listen(PORT, () => {
  console.log(`🚀 Seamly2D Web Backend server running on port ${PORT}`);
});