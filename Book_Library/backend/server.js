import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import bookRoutes from './routes/bookRoutes.js';
import { setDatabaseStatus } from './controllers/bookController.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || '';

// Connect to Database
if (MONGODB_URI) {
  mongoose
    .connect(MONGODB_URI)
    .then(() => {
      console.log('MongoDB Connected');
      setDatabaseStatus(true);
    })
    .catch((err) => {
      console.error('MongoDB Connection Error:', err.message);
      console.log('Falling back to in-memory storage');
      setDatabaseStatus(false);
    });
} else {
  console.log('No MONGODB_URI provided. Starting in-memory fallback mode.');
  setDatabaseStatus(false);
}

// Routes
app.use('/api/books', bookRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
