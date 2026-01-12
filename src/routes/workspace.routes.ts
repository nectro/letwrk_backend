import { Router } from 'express';
import { workspaceController } from '../controllers/workspace.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.use(authMiddleware); // All routes require authentication

router.get('/', workspaceController.getWorkspaces.bind(workspaceController));
router.get('/:id', workspaceController.getWorkspace.bind(workspaceController));
router.post('/', workspaceController.createWorkspace.bind(workspaceController));
router.put('/:id', workspaceController.updateWorkspace.bind(workspaceController));
router.delete('/:id', workspaceController.deleteWorkspace.bind(workspaceController));

export default router;
