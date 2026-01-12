import { Router } from 'express';
import { taskController } from '../controllers/task.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.use(authMiddleware); // All routes require authentication

router.get('/:projectId/tasks', taskController.getTasks.bind(taskController));
router.get('/:projectId/tasks/:id', taskController.getTask.bind(taskController));
router.post('/:projectId/tasks', taskController.createTask.bind(taskController));
router.put('/:projectId/tasks/:id', taskController.updateTask.bind(taskController));
router.patch('/:projectId/tasks/:id/move', taskController.moveTask.bind(taskController));
router.delete('/:projectId/tasks/:id', taskController.deleteTask.bind(taskController));

export default router;
