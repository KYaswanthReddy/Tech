import { Router } from 'express';
import { getMetaOptions, getMetaStats } from '../controllers/metaController.js';

const router = Router();
router.get('/options', getMetaOptions);
router.get('/stats', getMetaStats);

export default router;
