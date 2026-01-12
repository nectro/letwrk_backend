import { Router } from 'express';
import { integrationsController } from '../controllers/integrations.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.use(authMiddleware); // All routes require authentication

router.get('/:workspaceId/integrations', integrationsController.getIntegrations.bind(integrationsController));
router.get('/:workspaceId/integrations/:id', integrationsController.getIntegration.bind(integrationsController));
router.post('/:workspaceId/integrations', integrationsController.createIntegration.bind(integrationsController));
router.put('/:workspaceId/integrations/:id', integrationsController.updateIntegration.bind(integrationsController));
router.delete('/:workspaceId/integrations/:id', integrationsController.deleteIntegration.bind(integrationsController));

export default router;
