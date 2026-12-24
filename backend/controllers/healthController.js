import { getDatabaseStatus } from '../../database/index.js';

export function getHealth(_req, res) {
  res.json({
    status: 'ok',
    service: 'nextrole-api',
    uptimeSeconds: Math.round(process.uptime()),
    database: getDatabaseStatus(),
  });
}
