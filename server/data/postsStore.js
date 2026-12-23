import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import Post from '../models/Post.js';
import { getStorageMode } from '../config/db.js';
import { seedPosts } from './seedPosts.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, 'posts.json');

export function estimateReadTime(content = '') {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 180));
  return `${mins} min read`;
}

export function normalizeTags(rawTags) {
  if (Array.isArray(rawTags)) {
    return rawTags
      .map((t) => String(t).trim())
      .filter(Boolean)
      .slice(0, 6);
  }
  if (typeof rawTags === 'string') {
    return rawTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 6);
  }
  return [];
}

function readLocalPosts() {
  if (!fs.existsSync(DATA_FILE)) {
    const initialized = seedPosts.map((post) => ({
      ...post,
      id: crypto.randomUUID(),
      _id: crypto.randomUUID(),
      updatedAt: post.createdAt,
    }));
    initialized.forEach((p) => {
      p._id = p.id;
    });
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialized, null, 2));
    return initialized;
  }

  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeLocalPosts(posts) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2));
}

export async function ensureSeedData() {
  if (getStorageMode() === 'mongodb') {
    const count = await Post.countDocuments();
    if (count === 0) {
      await Post.insertMany(seedPosts);
      console.log(`[seed] Inserted ${seedPosts.length} sample tech updates into MongoDB.`);
    }
    return;
  }

  readLocalPosts();
}

export async function listPosts({ category, search, sort = 'latest' } = {}) {
  if (getStorageMode() === 'mongodb') {
    const query = {};
    if (category && category !== 'All') {
      query.category = category;
    }
    if (search && search.trim()) {
      const rx = new RegExp(search.trim(), 'i');
      query.$or = [{ title: rx }, { summary: rx }, { content: rx }, { tags: rx }];
    }
    const sortSpec = sort === 'popular' ? { likes: -1, createdAt: -1 } : { createdAt: -1 };
    const docs = await Post.find(query).sort(sortSpec);
    return docs.map((d) => d.toJSON());
  }

  let posts = readLocalPosts();
  if (category && category !== 'All') {
    posts = posts.filter((p) => p.category === category);
  }
  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    posts = posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q))
    );
  }
  posts.sort((a, b) => {
    if (sort === 'popular') {
      if ((b.likes || 0) !== (a.likes || 0)) return (b.likes || 0) - (a.likes || 0);
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
  return posts;
}

export async function getPostById(id) {
  if (getStorageMode() === 'mongodb') {
    const doc = await Post.findById(id);
    return doc ? doc.toJSON() : null;
  }
  const posts = readLocalPosts();
  return posts.find((p) => p.id === id || p._id === id) || null;
}

export async function createPost(payload) {
  const data = {
    title: payload.title.trim(),
    summary: payload.summary.trim(),
    content: payload.content.trim(),
    category: payload.category || 'Web Dev',
    tags: normalizeTags(payload.tags),
    author: payload.author?.trim() || 'K Yaswanth Reddy',
    link: payload.link?.trim() || '',
    featured: Boolean(payload.featured),
    readTime: estimateReadTime(payload.content),
  };

  if (getStorageMode() === 'mongodb') {
    const doc = await Post.create(data);
    return doc.toJSON();
  }

  const posts = readLocalPosts();
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const created = { id, _id: id, ...data, likes: 0, createdAt: now, updatedAt: now };
  posts.unshift(created);
  writeLocalPosts(posts);
  return created;
}

export async function updatePost(id, payload) {
  const updates = {};
  if (typeof payload.title === 'string') updates.title = payload.title.trim();
  if (typeof payload.summary === 'string') updates.summary = payload.summary.trim();
  if (typeof payload.content === 'string') {
    updates.content = payload.content.trim();
    updates.readTime = estimateReadTime(updates.content);
  }
  if (typeof payload.category === 'string') updates.category = payload.category;
  if (payload.tags !== undefined) updates.tags = normalizeTags(payload.tags);
  if (typeof payload.author === 'string') updates.author = payload.author.trim() || 'K Yaswanth Reddy';
  if (typeof payload.link === 'string') updates.link = payload.link.trim();
  if (typeof payload.featured === 'boolean') updates.featured = payload.featured;

  if (getStorageMode() === 'mongodb') {
    const doc = await Post.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });
    return doc ? doc.toJSON() : null;
  }

  const posts = readLocalPosts();
  const idx = posts.findIndex((p) => p.id === id || p._id === id);
  if (idx === -1) return null;
  posts[idx] = { ...posts[idx], ...updates, updatedAt: new Date().toISOString() };
  writeLocalPosts(posts);
  return posts[idx];
}

export async function deletePost(id) {
  if (getStorageMode() === 'mongodb') {
    const doc = await Post.findByIdAndDelete(id);
    return Boolean(doc);
  }

  const posts = readLocalPosts();
  const next = posts.filter((p) => p.id !== id && p._id !== id);
  if (next.length === posts.length) return false;
  writeLocalPosts(next);
  return true;
}

export async function likePost(id) {
  if (getStorageMode() === 'mongodb') {
    const doc = await Post.findByIdAndUpdate(id, { $inc: { likes: 1 } }, { new: true });
    return doc ? doc.toJSON() : null;
  }

  const posts = readLocalPosts();
  const idx = posts.findIndex((p) => p.id === id || p._id === id);
  if (idx === -1) return null;
  posts[idx] = {
    ...posts[idx],
    likes: (posts[idx].likes || 0) + 1,
    updatedAt: new Date().toISOString(),
  };
  writeLocalPosts(posts);
  return posts[idx];
}

export async function getStats() {
  const posts = await listPosts();
  const totalLikes = posts.reduce((acc, p) => acc + (p.likes || 0), 0);
  const categories = [...new Set(posts.map((p) => p.category))];
  const featuredCount = posts.filter((p) => p.featured).length;
  return {
    totalPosts: posts.length,
    totalLikes,
    categoriesCount: categories.length,
    categories,
    featuredCount,
  };
}
