import { Router } from 'express';
import {
  handleCreateOpportunity,
  handleDeleteOpportunity,
  handleGetOpportunity,
  handleHelpfulVote,
  handleListOpportunities,
  handleUpdateOpportunity,
} from '../controllers/opportunityController.js';

const router = Router();

router.get('/', handleListOpportunities);
router.post('/', handleCreateOpportunity);
router.get('/:id', handleGetOpportunity);
router.put('/:id', handleUpdateOpportunity);
router.patch('/:id/helpful', handleHelpfulVote);
router.delete('/:id', handleDeleteOpportunity);

export default router;
