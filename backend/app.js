const express = require('express');
const cors = require('cors');
const aiRoutes = require('./routes/aiRoutes');
const historyRoutes = require('./routes/historyRoutes');
const selectionRoutes = require('./routes/selectionRoutes');
const { clerkMiddleware } = require('./middlewares/authMiddleware');

const app = express();
app.use(cors());
app.use(express.json());
app.use(clerkMiddleware);

app.use('/api/query', aiRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/select', selectionRoutes);

module.exports = app;
