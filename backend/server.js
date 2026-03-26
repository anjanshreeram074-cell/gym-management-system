const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const memberRoutes = require('./routes/memberRoutes');
const trainerRoutes = require('./routes/trainerRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const statsRoutes = require('./routes/stats');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend static files
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// API Routes
app.use('/api/members', memberRoutes);
app.use('/api/trainers', trainerRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/stats', statsRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Gym Management API is running' });
});

// Start server
app.listen(PORT, () => {
    console.log(`\n🏋️  Gym Management System API`);
    console.log(`   Server running on http://localhost:${PORT}`);
    console.log(`   Frontend:  http://localhost:${PORT}/index.html`);
    console.log(`   API Base:  http://localhost:${PORT}/api\n`);
});
