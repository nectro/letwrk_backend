import { Router } from 'express';
import { columnController } from '../controllers/column.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.use(authMiddleware); // All routes require authentication

router.get('/:projectId/columns', columnController.getColumns.bind(columnController));
router.post('/:projectId/columns', columnController.createColumn.bind(columnController));
router.put('/:projectId/columns/:id', columnController.updateColumn.bind(columnController));
router.delete('/:projectId/columns/:id', columnController.deleteColumn.bind(columnController));
router.patch('/:projectId/columns/positions', columnController.updatePositions.bind(columnController));

export default router;
