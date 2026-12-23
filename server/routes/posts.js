import { Router } from 'express';
import { CATEGORIES } from '../models/Post.js';
import {
  listPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  likePost,
  getStats,
} from '../data/postsStore.js';

const router = Router();

router.get('/meta/stats', async (_req, res, next) => {
  try {
    const stats = await getStats();
    res.json(stats);
  } catch (err) {
    next(err);
  }
});

router.get('/meta/categories', (_req, res) => {
  res.json(CATEGORIES);
});

router.get('/', async (req, res, next) => {
  try {
    const { category, search, sort } = req.query;
    const posts = await listPosts({ category, search, sort });
    res.json(posts);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const post = await getPostById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Update not found' });
    res.json(post);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { title, summary, content, category } = req.body || {};
    if (!title?.trim() || !summary?.trim() || !content?.trim()) {
      return res.status(400).json({ error: 'Title, summary, and content are required.' });
    }
    if (category && !CATEGORIES.includes(category)) {
      return res.status(400).json({ error: `Invalid category. Use one of: ${CATEGORIES.join(', ')}` });
    }
    const created = await createPost(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const updated = await updatePost(req.params.id, req.body || {});
    if (!updated) return res.status(404).json({ error: 'Update not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.patch('/:id/like', async (req, res, next) => {
  try {
    const updated = await likePost(req.params.id);
    if (!updated) return res.status(404).json({ error: 'Update not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const removed = await deletePost(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Update not found' });
    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
});

export default router;
