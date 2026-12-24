import {
  getOpportunityById,
  listTracks,
  removeTrack,
  upsertTrack,
} from '../../database/index.js';
import { validateTrackInput } from '../validators/opportunityValidator.js';

export async function handleListTracks(_req, res, next) {
  try {
    const tracks = await listTracks();
    res.json(tracks);
  } catch (err) {
    next(err);
  }
}

export async function handleUpsertTrack(req, res, next) {
  try {
    const opportunity = await getOpportunityById(req.params.opportunityId);
    if (!opportunity) {
      return res.status(404).json({ error: 'Opportunity not found.' });
    }

    const errors = validateTrackInput(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ error: errors[0], details: errors });
    }

    const saved = await upsertTrack(req.params.opportunityId, req.body || {});
    return res.json(saved);
  } catch (err) {
    return next(err);
  }
}

export async function handleRemoveTrack(req, res, next) {
  try {
    const removed = await removeTrack(req.params.opportunityId);
    if (!removed) return res.status(404).json({ error: 'Saved entry not found.' });
    return res.json({ removed: true, opportunityId: req.params.opportunityId });
  } catch (err) {
    return next(err);
  }
}
