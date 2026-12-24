import Opportunity from '../models/Opportunity.js';
import ApplicationTrack from '../models/ApplicationTrack.js';
import {
  buildOpportunityPayload,
  computeStats,
  escapeRegex,
  normalizeDeadline,
  normalizeStringList,
  parseCompensationValue,
} from './utils.js';

function buildSort(sort = 'newest') {
  switch (sort) {
    case 'deadline':
      return { deadline: 1, createdAt: -1 };
    case 'compensation':
      return { compensationValue: -1, createdAt: -1 };
    case 'helpful':
      return { helpfulCount: -1, createdAt: -1 };
    default:
      return { featured: -1, createdAt: -1 };
  }
}

export async function listOpportunities(filters = {}) {
  const query = {};
  const andClauses = [];

  if (filters.type && filters.type !== 'All') {
    query.type = filters.type;
  }
  if (filters.workMode && filters.workMode !== 'All') {
    query.workMode = filters.workMode;
  }
  if (filters.domain && filters.domain !== 'All') {
    query.domain = filters.domain;
  }
  if (filters.batch && filters.batch !== 'All') {
    query.batches = filters.batch;
  }
  if (filters.verifiedOnly) {
    query.verified = true;
  }
  if (filters.hideExpired) {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    andClauses.push({
      $or: [{ deadline: null }, { deadline: { $gte: startOfToday } }],
    });
  }
  if (filters.closingSoon) {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const weekLater = new Date(startOfToday.getTime() + 7 * 24 * 60 * 60 * 1000);
    weekLater.setHours(23, 59, 59, 999);
    query.deadline = { $gte: startOfToday, $lte: weekLater };
  }
  if (filters.search && filters.search.trim()) {
    const rx = new RegExp(escapeRegex(filters.search.trim()), 'i');
    andClauses.push({
      $or: [
        { title: rx },
        { company: rx },
        { location: rx },
        { summary: rx },
        { domain: rx },
        { tags: rx },
        { batches: rx },
      ],
    });
  }

  if (andClauses.length > 0) {
    query.$and = andClauses;
  }

  const docs = await Opportunity.find(query).sort(buildSort(filters.sort));
  return docs.map((doc) => doc.toJSON());
}

export async function getOpportunityById(id) {
  const doc = await Opportunity.findById(id);
  return doc ? doc.toJSON() : null;
}

export async function createOpportunity(input) {
  const payload = buildOpportunityPayload(input);
  const doc = await Opportunity.create(payload);
  return doc.toJSON();
}

export async function updateOpportunity(id, input = {}) {
  const updates = {};
  const scalarFields = [
    'title',
    'company',
    'type',
    'workMode',
    'domain',
    'location',
    'currency',
    'applyUrl',
    'sourceNote',
    'summary',
    'sharedBy',
  ];

  for (const field of scalarFields) {
    if (typeof input[field] === 'string') {
      updates[field] = input[field].trim();
    }
  }
  if (typeof input.compensationLabel === 'string') {
    updates.compensationLabel = input.compensationLabel.trim() || 'Disclosed during process';
    updates.compensationValue = parseCompensationValue(
      updates.compensationLabel,
      input.compensationValue
    );
  }
  if (input.deadline !== undefined) {
    updates.deadline = normalizeDeadline(input.deadline);
  }
  if (input.batches !== undefined) {
    updates.batches = normalizeStringList(input.batches, { max: 6 });
  }
  if (input.responsibilities !== undefined) {
    updates.responsibilities = normalizeStringList(input.responsibilities, {
      max: 8,
      splitNewlines: true,
    });
  }
  if (input.requirements !== undefined) {
    updates.requirements = normalizeStringList(input.requirements, {
      max: 8,
      splitNewlines: true,
    });
  }
  if (input.perks !== undefined) {
    updates.perks = normalizeStringList(input.perks, { max: 6 });
  }
  if (input.tags !== undefined) {
    updates.tags = normalizeStringList(input.tags, { max: 8 });
  }
  if (typeof input.verified === 'boolean') updates.verified = input.verified;
  if (typeof input.featured === 'boolean') updates.featured = input.featured;

  const doc = await Opportunity.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });
  return doc ? doc.toJSON() : null;
}

export async function deleteOpportunity(id) {
  const doc = await Opportunity.findByIdAndDelete(id);
  if (!doc) return false;
  await ApplicationTrack.deleteOne({ opportunityId: id });
  return true;
}

export async function incrementHelpful(id) {
  const doc = await Opportunity.findByIdAndUpdate(
    id,
    { $inc: { helpfulCount: 1 } },
    { new: true }
  );
  return doc ? doc.toJSON() : null;
}

export async function listTracks() {
  const docs = await ApplicationTrack.find({}).sort({ updatedAt: -1 });
  return docs.map((doc) => doc.toJSON());
}

export async function upsertTrack(opportunityId, { stage = 'Saved', notes } = {}) {
  const update = { stage };
  if (typeof notes === 'string') {
    update.notes = notes.trim();
  }
  if (stage === 'Applied') {
    update.appliedAt = new Date();
  }

  const doc = await ApplicationTrack.findOneAndUpdate(
    { opportunityId },
    { $set: update },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );
  return doc.toJSON();
}

export async function removeTrack(opportunityId) {
  const result = await ApplicationTrack.deleteOne({ opportunityId });
  return result.deletedCount > 0;
}

export async function getStats() {
  const [opportunities, tracks] = await Promise.all([
    Opportunity.find({}),
    ApplicationTrack.find({}),
  ]);
  return computeStats(
    opportunities.map((d) => d.toJSON()),
    tracks.map((d) => d.toJSON())
  );
}

export async function seedMongo(seedData, { reset = false } = {}) {
  if (reset) {
    await Opportunity.deleteMany({});
    await ApplicationTrack.deleteMany({});
  }
  const existing = await Opportunity.countDocuments();
  if (existing > 0) {
    return { inserted: 0, skipped: true };
  }
  const docs = await Opportunity.insertMany(seedData);
  return { inserted: docs.length, skipped: false };
}
