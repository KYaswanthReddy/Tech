import { getDatabaseEngine } from '../config/connection.js';
import * as mongoAdapter from './mongoAdapter.js';
import * as jsonAdapter from './jsonAdapter.js';

function activeAdapter() {
  return getDatabaseEngine() === 'mongodb' ? mongoAdapter : jsonAdapter;
}

export function listOpportunities(filters) {
  return activeAdapter().listOpportunities(filters);
}

export function getOpportunityById(id) {
  return activeAdapter().getOpportunityById(id);
}

export function createOpportunity(input) {
  return activeAdapter().createOpportunity(input);
}

export function updateOpportunity(id, input) {
  return activeAdapter().updateOpportunity(id, input);
}

export function deleteOpportunity(id) {
  return activeAdapter().deleteOpportunity(id);
}

export function incrementHelpful(id) {
  return activeAdapter().incrementHelpful(id);
}

export function listTracks() {
  return activeAdapter().listTracks();
}

export function upsertTrack(opportunityId, payload) {
  return activeAdapter().upsertTrack(opportunityId, payload);
}

export function removeTrack(opportunityId) {
  return activeAdapter().removeTrack(opportunityId);
}

export function getStats() {
  return activeAdapter().getStats();
}

export async function ensureSeedData(seedData, options = {}) {
  if (getDatabaseEngine() === 'mongodb') {
    return mongoAdapter.seedMongo(seedData, options);
  }
  return jsonAdapter.seedJson(seedData, options);
}
