const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const JSONDatabase = require('./src/utils/database');

const simulationRoutes = require('./src/routes/simulation');
const scenarioRoutes = require('./src/routes/scenarios');
const reportRoutes = require('./src/routes/reports');

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-domain.com'] 
    : ['http://localhost:3000']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database setup
global.db = new JSONDatabase();

// Routes
app.use('/api/simulation', simulationRoutes);
app.use('/api/scenarios', scenarioRoutes);
app.use('/api/reports', reportRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

process.on('SIGINT', () => {
  console.log('Server shutting down');
  process.exit(0);
});