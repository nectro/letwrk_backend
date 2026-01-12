import { Router } from 'express';
import { teamController } from '../controllers/team.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.use(authMiddleware); // All routes require authentication

router.get('/:workspaceId/members', teamController.getMembers.bind(teamController));
router.post('/:workspaceId/members', teamController.inviteMember.bind(teamController));
router.delete('/:workspaceId/members/:userId', teamController.removeMember.bind(teamController));
router.patch('/:workspaceId/members/:userId/role', teamController.updateMemberRole.bind(teamController));

export default router;
