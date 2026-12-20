require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./src/config/db');

const dueRoutes = require('./src/routes/dueRoutes');
const authRoutes = require('./src/routes/authRoutes');

const {
  notFound,
  errorHandler
} = require('./src/middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Authentication routes
app.use('/api/auth', authRoutes);

// Due routes
app.use('/api/dues', dueRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });