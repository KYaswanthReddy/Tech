import { getDatabaseStatus } from '../../database/index.js';

export function getHealth(_req, res) {
  res.json({
    status: 'ok',
    service: 'nextrole-api',
    version: '2.0.0',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
    database: getDatabaseStatus(),
  });
}
