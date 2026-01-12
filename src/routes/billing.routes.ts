import { Router } from 'express';
import { billingController } from '../controllers/billing.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.use(authMiddleware); // All routes require authentication

router.get('/subscription', billingController.getSubscription.bind(billingController));
router.put('/subscription/:id', billingController.updateSubscription.bind(billingController));
router.get('/subscription/:subscriptionId/invoices', billingController.getInvoices.bind(billingController));

export default router;
