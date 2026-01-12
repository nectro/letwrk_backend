import express, { Express } from 'express';
import cors from 'cors';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler';
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import workspaceRoutes from './routes/workspace.routes';
import projectRoutes from './routes/project.routes';
import columnRoutes from './routes/column.routes';
import taskRoutes from './routes/task.routes';
import contextRoutes from './routes/context.routes';
import teamRoutes from './routes/team.routes';
import billingRoutes from './routes/billing.routes';
import integrationsRoutes from './routes/integrations.routes';
import aiProxyRoutes from './routes/aiProxy.routes';

const app: Express = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/workspaces', workspaceRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/projects', columnRoutes);
app.use('/api/projects', taskRoutes);
app.use('/api/projects', contextRoutes);
app.use('/api/workspaces', teamRoutes);
app.use('/api/billing', billingRoutes);
app.use('/api/integrations', integrationsRoutes);
app.use('/api/ai', aiProxyRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
