import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  ensureSeedData,
  filterClosingSoon,
  isClosingWithinDays,
  parseCompensationValue,
  seedOpportunities,
} from '../../database/index.js';
import { createApp } from '../app.js';
import {
  isValidHttpUrl,
  validateOpportunityInput,
} from '../validators/opportunityValidator.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STORE_PATH = path.resolve(__dirname, '../../database/data/store.json');

let server;
let baseUrl;
let previousStore = null;

async function jsonFetch(urlPath, options = {}) {
  const res = await fetch(`${baseUrl}${urlPath}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const body = await res.json();
  return { status: res.status, body };
}

before(async () => {
  process.env.NODE_ENV = 'test';
  previousStore = fs.existsSync(STORE_PATH) ? fs.readFileSync(STORE_PATH, 'utf-8') : null;
  await ensureSeedData(seedOpportunities, { reset: true });

  const app = createApp();
  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
  if (previousStore === null) {
    if (fs.existsSync(STORE_PATH)) fs.unlinkSync(STORE_PATH);
  } else {
    fs.writeFileSync(STORE_PATH, previousStore);
  }
});

describe('unit validators and database parsers', () => {
  it('validates http(s) URLs only', () => {
    assert.equal(isValidHttpUrl('https://stripe.com/jobs'), true);
    assert.equal(isValidHttpUrl('http://localhost:3000'), true);
    assert.equal(isValidHttpUrl('javascript:alert(1)'), false);
    assert.equal(isValidHttpUrl('not-a-url'), false);
  });

  it('parses INR LPA and monthly stipend values for sorting', () => {
    assert.equal(parseCompensationValue('₹20–24 LPA'), 2200000);
    assert.equal(parseCompensationValue('₹50k/mo'), 600000);
    assert.equal(parseCompensationValue('₹45,000 / mo'), 540000);
  });

  it('reports missing required opportunity fields', () => {
    const errors = validateOpportunityInput({ title: 'SDE Intern' });
    assert.ok(errors.length >= 3);
  });

  it('detects and filters closing-soon opportunities', () => {
    const soon = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString();
    const later = new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString();
    assert.equal(isClosingWithinDays(soon, 7), true);
    assert.equal(isClosingWithinDays(later, 7), false);
    assert.equal(
      filterClosingSoon([{ deadline: soon }, { deadline: later }, { deadline: null }], 7).length,
      1
    );
  });
});

describe('NextRole REST API integration', () => {
  let createdId;

  it('returns health status with active database engine', async () => {
    const { status, body } = await jsonFetch('/api/health');
    assert.equal(status, 200);
    assert.equal(body.status, 'ok');
    assert.equal(body.version, '2.0.0');
    assert.ok(body.timestamp);
    assert.equal(body.database.engine, 'json');
  });

  it('lists seeded opportunities and metadata stats', async () => {
    const listRes = await jsonFetch('/api/opportunities');
    assert.equal(listRes.status, 200);
    assert.equal(listRes.body.length, seedOpportunities.length);

    const statsRes = await jsonFetch('/api/meta/stats');
    assert.equal(statsRes.status, 200);
    assert.equal(statsRes.body.totalOpportunities, seedOpportunities.length);
  });

  it('filters expired listings cleanly when hideExpired=true', async () => {
    const { status, body } = await jsonFetch('/api/opportunities?hideExpired=true');
    assert.equal(status, 200);
    assert.equal(body.length, seedOpportunities.length - 1);
  });

  it('rejects invalid opportunity payloads with 400', async () => {
    const { status, body } = await jsonFetch('/api/opportunities', {
      method: 'POST',
      body: JSON.stringify({ title: 'Broken', applyUrl: 'ftp://bad.example' }),
    });
    assert.equal(status, 400);
    assert.ok(body.error);
  });

  it('creates, updates, upvotes, tracks, and deletes an opportunity', async () => {
    const createRes = await jsonFetch('/api/opportunities', {
      method: 'POST',
      body: JSON.stringify({
        title: 'Backend Platform Intern',
        company: 'Acme Cloud',
        type: 'Internship',
        workMode: 'Remote',
        domain: 'Backend',
        location: 'Remote (India)',
        compensationLabel: '₹40,000 / mo',
        batches: ['2026', '2027'],
        applyUrl: 'https://example.com/apply',
        summary: 'Build reliable Node.js APIs and observability tooling.',
        tags: ['Node.js', 'Express', 'MongoDB'],
        verified: true,
      }),
    });
    assert.equal(createRes.status, 201);
    createdId = createRes.body.id;

    const updateRes = await jsonFetch(`/api/opportunities/${createdId}`, {
      method: 'PUT',
      body: JSON.stringify({ compensationLabel: '₹50,000 / mo' }),
    });
    assert.equal(updateRes.status, 200);
    assert.equal(updateRes.body.compensationValue, 600000);

    const voteRes = await jsonFetch(`/api/opportunities/${createdId}/helpful`, {
      method: 'PATCH',
    });
    assert.equal(voteRes.status, 200);
    assert.equal(voteRes.body.helpfulCount, 1);

    const trackRes = await jsonFetch(`/api/tracker/${createdId}`, {
      method: 'PUT',
      body: JSON.stringify({ stage: 'Applied', notes: 'Applied with referral.' }),
    });
    assert.equal(trackRes.status, 200);
    assert.equal(trackRes.body.stage, 'Applied');

    const deleteRes = await jsonFetch(`/api/opportunities/${createdId}`, {
      method: 'DELETE',
    });
    assert.equal(deleteRes.status, 200);
    assert.equal(deleteRes.body.deleted, true);

    const tracksAfterDelete = await jsonFetch('/api/tracker');
    assert.equal(
      tracksAfterDelete.body.some((item) => item.opportunityId === createdId),
      false
    );
  });
});
