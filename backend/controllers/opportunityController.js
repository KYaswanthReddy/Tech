import {
  createOpportunity,
  deleteOpportunity,
  getOpportunityById,
  incrementHelpful,
  listOpportunities,
  updateOpportunity,
} from '../../database/index.js';
import {
  validateOpportunityInput,
  validateOpportunityQuery,
} from '../validators/opportunityValidator.js';

export async function handleListOpportunities(req, res, next) {
  try {
    const filters = validateOpportunityQuery(req.query);
    const items = await listOpportunities(filters);
    res.json(items);
  } catch (err) {
    next(err);
  }
}

export async function handleGetOpportunity(req, res, next) {
  try {
    const item = await getOpportunityById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Opportunity not found.' });
    return res.json(item);
  } catch (err) {
    return next(err);
  }
}

export async function handleCreateOpportunity(req, res, next) {
  try {
    const errors = validateOpportunityInput(req.body, { partial: false });
    if (errors.length > 0) {
      return res.status(400).json({ error: errors[0], details: errors });
    }
    const created = await createOpportunity(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
}

export async function handleUpdateOpportunity(req, res, next) {
  try {
    const errors = validateOpportunityInput(req.body, { partial: true });
    if (errors.length > 0) {
      return res.status(400).json({ error: errors[0], details: errors });
    }
    const updated = await updateOpportunity(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Opportunity not found.' });
    return res.json(updated);
  } catch (err) {
    return next(err);
  }
}

export async function handleDeleteOpportunity(req, res, next) {
  try {
    const removed = await deleteOpportunity(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Opportunity not found.' });
    return res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    return next(err);
  }
}

export async function handleHelpfulVote(req, res, next) {
  try {
    const updated = await incrementHelpful(req.params.id);
    if (!updated) return res.status(404).json({ error: 'Opportunity not found.' });
    return res.json(updated);
  } catch (err) {
    return next(err);
  }
}
