import { Router } from 'express';
import { contextController } from '../controllers/context.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.use(authMiddleware); // All routes require authentication

router.get('/:projectId/contexts', contextController.getContexts.bind(contextController));
router.get('/:projectId/contexts/:id', contextController.getContext.bind(contextController));
router.post('/:projectId/contexts', contextController.createContext.bind(contextController));
router.put('/:projectId/contexts/:id', contextController.updateContext.bind(contextController));
router.delete('/:projectId/contexts/:id', contextController.deleteContext.bind(contextController));

export default router;
