import { Router, Request, Response } from 'express';
import { query } from '../db';
import { checkAllTweets } from '../jobs/checkTweets';

const router = Router();

/**
 * Health check
 */
router.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

/**
 * List available spaces
 */
router.get('/api/spaces', async (_req: Request, res: Response) => {
  try {
    const result = await query('SELECT space, keywords FROM space_keywords ORDER BY space');
    res.json({
      spaces: result.rows.map(r => ({
        name: r.space,
        keywords: r.keywords
      }))
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Register a new user
 */
router.post('/api/users', async (req: Request, res: Response) => {
  const { email, space, webhook_url } = req.body;
  
  if (!email || !space) {
    res.status(400).json({ error: 'email and space are required' });
    return;
  }
  
  try {
    // Validate space exists
    const spaceCheck = await query('SELECT space FROM space_keywords WHERE space = $1', [space]);
    if (spaceCheck.rows.length === 0) {
      res.status(400).json({ error: `Invalid space: ${space}. Use GET /api/spaces to see available options.` });
      return;
    }
    
    const result = await query(
      `INSERT INTO users (email, space, webhook_url)
       VALUES ($1, $2, $3)
       ON CONFLICT (email) DO UPDATE SET space = $2, webhook_url = $3
       RETURNING id, email, space, webhook_url, created_at`,
      [email, space, webhook_url || null]
    );
    
    res.status(201).json({ user: result.rows[0] });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Get user's alert history
 */
router.get('/api/alerts/:userId', async (req: Request, res: Response) => {
  const { userId } = req.params;
  const limit = parseInt(req.query.limit as string) || 50;
  
  try {
    const result = await query(
      `SELECT a.*, v.name as vc_name, v.twitter_handle, v.fund_name
       FROM alerts a
       JOIN vcs v ON v.id = a.vc_id
       WHERE a.user_id = $1
       ORDER BY a.sent_at DESC
       LIMIT $2`,
      [userId, limit]
    );
    
    res.json({ alerts: result.rows });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Manually trigger a check (for testing)
 */
router.post('/api/check', async (_req: Request, res: Response) => {
  try {
    const result = await checkAllTweets();
    res.json({
      message: 'Check completed',
      ...result
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * List all VCs
 */
router.get('/api/vcs', async (_req: Request, res: Response) => {
  try {
    const result = await query(
      'SELECT id, name, twitter_handle, fund_name, focus_areas, active FROM vcs ORDER BY name'
    );
    res.json({ vcs: result.rows });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Get stats
 */
router.get('/api/stats', async (_req: Request, res: Response) => {
  try {
    const [usersCount, vcsCount, alertsCount, recentAlerts] = await Promise.all([
      query('SELECT COUNT(*) FROM users'),
      query('SELECT COUNT(*) FROM vcs WHERE active = true'),
      query('SELECT COUNT(*) FROM alerts'),
      query('SELECT COUNT(*) FROM alerts WHERE sent_at > NOW() - INTERVAL \'24 hours\'')
    ]);
    
    res.json({
      users: parseInt(usersCount.rows[0].count),
      active_vcs: parseInt(vcsCount.rows[0].count),
      total_alerts: parseInt(alertsCount.rows[0].count),
      alerts_24h: parseInt(recentAlerts.rows[0].count)
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
