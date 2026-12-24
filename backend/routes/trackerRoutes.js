import { Router } from 'express';
import {
  handleListTracks,
  handleRemoveTrack,
  handleUpsertTrack,
} from '../controllers/trackerController.js';

const router = Router();

router.get('/', handleListTracks);
router.put('/:opportunityId', handleUpsertTrack);
router.delete('/:opportunityId', handleRemoveTrack);

export default router;
