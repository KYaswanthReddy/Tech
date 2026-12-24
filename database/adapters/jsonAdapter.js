import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildOpportunityPayload,
  computeStats,
  isClosingWithinDays,
  isExpired,
  normalizeDeadline,
  normalizeStringList,
  parseCompensationValue,
} from './utils.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../data');
const DATA_FILE = path.join(DATA_DIR, 'store.json');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readStore() {
  ensureDataDir();
  if (!fs.existsSync(DATA_FILE)) {
    return { opportunities: [], tracks: [] };
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    return {
      opportunities: Array.isArray(parsed.opportunities) ? parsed.opportunities : [],
      tracks: Array.isArray(parsed.tracks) ? parsed.tracks : [],
    };
  } catch {
    return { opportunities: [], tracks: [] };
  }
}

function writeStore(store) {
  ensureDataDir();
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2));
}

function matchesSearch(item, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [
    item.title,
    item.company,
    item.location,
    item.summary,
    item.domain,
    item.type,
    item.workMode,
    ...(item.tags || []),
    ...(item.batches || []),
  ]
    .filter(Boolean)
    .some((value) => String(value).toLowerCase().includes(q));
}

function sortOpportunities(items, sort = 'newest') {
  return [...items].sort((a, b) => {
    if (sort === 'deadline') {
      const aTime = a.deadline ? new Date(a.deadline).getTime() : Number.MAX_SAFE_INTEGER;
      const bTime = b.deadline ? new Date(b.deadline).getTime() : Number.MAX_SAFE_INTEGER;
      if (aTime !== bTime) return aTime - bTime;
    } else if (sort === 'compensation') {
      if ((b.compensationValue || 0) !== (a.compensationValue || 0)) {
        return (b.compensationValue || 0) - (a.compensationValue || 0);
      }
    } else if (sort === 'helpful') {
      if ((b.helpfulCount || 0) !== (a.helpfulCount || 0)) {
        return (b.helpfulCount || 0) - (a.helpfulCount || 0);
      }
    } else if (Boolean(b.featured) !== Boolean(a.featured)) {
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    }

    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

export async function listOpportunities(filters = {}) {
  let items = readStore().opportunities;

  if (filters.type && filters.type !== 'All') {
    items = items.filter((item) => item.type === filters.type);
  }
  if (filters.workMode && filters.workMode !== 'All') {
    items = items.filter((item) => item.workMode === filters.workMode);
  }
  if (filters.domain && filters.domain !== 'All') {
    items = items.filter((item) => item.domain === filters.domain);
  }
  if (filters.batch && filters.batch !== 'All') {
    items = items.filter((item) => (item.batches || []).includes(filters.batch));
  }
  if (filters.verifiedOnly) {
    items = items.filter((item) => Boolean(item.verified));
  }
  if (filters.hideExpired) {
    items = items.filter((item) => !isExpired(item.deadline));
  }
  if (filters.closingSoon) {
    items = items.filter((item) => isClosingWithinDays(item.deadline, 7));
  }
  if (filters.search) {
    items = items.filter((item) => matchesSearch(item, filters.search));
  }

  return sortOpportunities(items, filters.sort);
}

export async function getOpportunityById(id) {
  return readStore().opportunities.find((item) => item.id === id || item._id === id) || null;
}

export async function createOpportunity(input) {
  const store = readStore();
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const created = {
    id,
    _id: id,
    ...buildOpportunityPayload(input),
    helpfulCount: 0,
    createdAt: now,
    updatedAt: now,
  };
  store.opportunities.unshift(created);
  writeStore(store);
  return created;
}

export async function updateOpportunity(id, input = {}) {
  const store = readStore();
  const idx = store.opportunities.findIndex((item) => item.id === id || item._id === id);
  if (idx === -1) return null;

  const current = store.opportunities[idx];
  const next = { ...current };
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
      next[field] = input[field].trim();
    }
  }
  if (typeof input.compensationLabel === 'string') {
    next.compensationLabel = input.compensationLabel.trim() || 'Disclosed during process';
    next.compensationValue = parseCompensationValue(
      next.compensationLabel,
      input.compensationValue
    );
  }
  if (input.deadline !== undefined) next.deadline = normalizeDeadline(input.deadline);
  if (input.batches !== undefined) next.batches = normalizeStringList(input.batches, { max: 6 });
  if (input.responsibilities !== undefined) {
    next.responsibilities = normalizeStringList(input.responsibilities, {
      max: 8,
      splitNewlines: true,
    });
  }
  if (input.requirements !== undefined) {
    next.requirements = normalizeStringList(input.requirements, {
      max: 8,
      splitNewlines: true,
    });
  }
  if (input.perks !== undefined) next.perks = normalizeStringList(input.perks, { max: 6 });
  if (input.tags !== undefined) next.tags = normalizeStringList(input.tags, { max: 8 });
  if (typeof input.verified === 'boolean') next.verified = input.verified;
  if (typeof input.featured === 'boolean') next.featured = input.featured;
  next.updatedAt = new Date().toISOString();

  store.opportunities[idx] = next;
  writeStore(store);
  return next;
}

export async function deleteOpportunity(id) {
  const store = readStore();
  const initialLength = store.opportunities.length;
  store.opportunities = store.opportunities.filter((item) => item.id !== id && item._id !== id);
  if (store.opportunities.length === initialLength) return false;
  store.tracks = store.tracks.filter((track) => track.opportunityId !== id);
  writeStore(store);
  return true;
}

export async function incrementHelpful(id) {
  const store = readStore();
  const idx = store.opportunities.findIndex((item) => item.id === id || item._id === id);
  if (idx === -1) return null;
  store.opportunities[idx] = {
    ...store.opportunities[idx],
    helpfulCount: (store.opportunities[idx].helpfulCount || 0) + 1,
    updatedAt: new Date().toISOString(),
  };
  writeStore(store);
  return store.opportunities[idx];
}

export async function listTracks() {
  return [...readStore().tracks].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export async function upsertTrack(opportunityId, { stage = 'Saved', notes } = {}) {
  const store = readStore();
  const now = new Date().toISOString();
  const idx = store.tracks.findIndex((track) => track.opportunityId === opportunityId);

  if (idx === -1) {
    const id = crypto.randomUUID();
    const created = {
      id,
      _id: id,
      opportunityId,
      stage,
      notes: typeof notes === 'string' ? notes.trim() : '',
      appliedAt: stage === 'Applied' ? now : null,
      createdAt: now,
      updatedAt: now,
    };
    store.tracks.unshift(created);
    writeStore(store);
    return created;
  }

  const next = {
    ...store.tracks[idx],
    stage,
    notes: typeof notes === 'string' ? notes.trim() : store.tracks[idx].notes,
    appliedAt:
      stage === 'Applied'
        ? store.tracks[idx].appliedAt || now
        : store.tracks[idx].appliedAt,
    updatedAt: now,
  };
  store.tracks[idx] = next;
  writeStore(store);
  return next;
}

export async function removeTrack(opportunityId) {
  const store = readStore();
  const next = store.tracks.filter((track) => track.opportunityId !== opportunityId);
  if (next.length === store.tracks.length) return false;
  store.tracks = next;
  writeStore(store);
  return true;
}

export async function getStats() {
  const store = readStore();
  return computeStats(store.opportunities, store.tracks);
}

export async function seedJson(seedData, { reset = false } = {}) {
  const store = readStore();
  if (!reset && store.opportunities.length > 0) {
    return { inserted: 0, skipped: true };
  }

  const opportunities = seedData.map((item) => {
    const id = crypto.randomUUID();
    const createdAt = item.createdAt || new Date().toISOString();
    return {
      id,
      _id: id,
      ...item,
      createdAt,
      updatedAt: createdAt,
    };
  });

  writeStore({
    opportunities,
    tracks: reset ? [] : store.tracks,
  });
  return { inserted: opportunities.length, skipped: false };
}
