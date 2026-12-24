import {
  BATCH_OPTIONS,
  CURRENCIES,
  DOMAINS,
  OPPORTUNITY_TYPES,
  SORT_OPTIONS,
  TRACKER_STAGES,
  WORK_MODES,
  getStats,
} from '../../database/index.js';

export async function getMetaOptions(_req, res) {
  res.json({
    types: OPPORTUNITY_TYPES,
    workModes: WORK_MODES,
    domains: DOMAINS,
    batches: BATCH_OPTIONS,
    stages: TRACKER_STAGES,
    currencies: CURRENCIES,
    sortOptions: SORT_OPTIONS,
  });
}

export async function getMetaStats(_req, res, next) {
  try {
    const stats = await getStats();
    res.json(stats);
  } catch (err) {
    next(err);
  }
}
