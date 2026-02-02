import 'dotenv/config';
import express from 'express';
import cron from 'node-cron';
import routes from './routes';
import { checkAllTweets } from './jobs/checkTweets';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Request logging
app.use((req, _res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.path}`);
  next();
});

// Routes
app.use(routes);

// Root endpoint
app.get('/', (_req, res) => {
  res.json({
    name: 'VentureBird API',
    version: '1.0.0',
    description: 'Monitor VC tweets and generate outreach openers',
    endpoints: {
      'GET /health': 'Health check',
      'GET /api/spaces': 'List available spaces',
      'POST /api/users': 'Register user (email, space, webhook_url)',
      'GET /api/alerts/:userId': 'Get user alert history',
      'POST /api/check': 'Manually trigger tweet check',
      'GET /api/vcs': 'List all VCs',
      'GET /api/stats': 'Get stats'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🐦 VentureBird API running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  
  // Schedule cron job: every 30 minutes
  if (process.env.ENABLE_CRON !== 'false') {
    cron.schedule('*/30 * * * *', async () => {
      console.log('⏰ Cron job triggered');
      try {
        await checkAllTweets();
      } catch (error) {
        console.error('Cron job failed:', error);
      }
    });
    console.log('📅 Cron job scheduled: every 30 minutes');
  }
});
