const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// 👇 FORCE dotenv to load correctly
dotenv.config({ path: './.env' });

// 👇 DEBUG (you can remove later)
console.log("MONGO_URI:", process.env.MONGO_URI);

const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const assignmentRoutes = require('./routes/assignments');
const noteRoutes = require('./routes/notes');
const quizRoutes = require('./routes/quizzes');
const resourceRoutes = require('./routes/resources');
const userRoutes = require('./routes/user');
const analyticsRoutes = require('./routes/analytics');

// 👇 connect DB AFTER dotenv
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/user', userRoutes);
app.use('/api/analytics', analyticsRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Student Life Companion API' });
});

// Port
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});