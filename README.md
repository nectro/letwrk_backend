# Letwrk Backend

Complete backend architecture for Letwrk - an AI-powered project workspace.

## Architecture

- **Core Backend**: TypeScript + Express + Prisma (PostgreSQL + Redis)
- **AI Service**: Python + FastAPI + LangChain

## Setup

### Prerequisites

- Node.js 18+
- Python 3.11+
- Docker & Docker Compose
- PostgreSQL (via Docker)
- Redis (via Docker)

### Core Backend Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Set up database:
```bash
# Start PostgreSQL and Redis
docker-compose up -d postgres redis

# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate
```

4. Start the server:
```bash
# Development
npm run dev

# Production
npm run build
npm start
```

### AI Service Setup

1. Navigate to AI service directory:
```bash
cd ai-service
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your AI API key
```

5. Start the service:
```bash
# Development
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Or using Docker
docker-compose up ai-service
```

## Docker Compose

Start all services:
```bash
docker-compose up -d
```

Stop all services:
```bash
docker-compose down
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `PUT /api/users/password` - Change password

### Workspaces
- `GET /api/workspaces` - List workspaces
- `POST /api/workspaces` - Create workspace
- `GET /api/workspaces/:id` - Get workspace
- `PUT /api/workspaces/:id` - Update workspace
- `DELETE /api/workspaces/:id` - Delete workspace

### Projects
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Columns
- `GET /api/projects/:projectId/columns` - List columns
- `POST /api/projects/:projectId/columns` - Create column
- `PUT /api/projects/:projectId/columns/:id` - Update column
- `DELETE /api/projects/:projectId/columns/:id` - Delete column

### Tasks
- `GET /api/projects/:projectId/tasks` - List tasks
- `POST /api/projects/:projectId/tasks` - Create task
- `GET /api/projects/:projectId/tasks/:id` - Get task
- `PUT /api/projects/:projectId/tasks/:id` - Update task
- `PATCH /api/projects/:projectId/tasks/:id/move` - Move task
- `DELETE /api/projects/:projectId/tasks/:id` - Delete task

### Context
- `GET /api/projects/:projectId/contexts` - List contexts
- `POST /api/projects/:projectId/contexts` - Create context
- `GET /api/projects/:projectId/contexts/:id` - Get context
- `PUT /api/projects/:projectId/contexts/:id` - Update context
- `DELETE /api/projects/:projectId/contexts/:id` - Delete context

### Team
- `GET /api/workspaces/:workspaceId/members` - List members
- `POST /api/workspaces/:workspaceId/members` - Invite member
- `DELETE /api/workspaces/:workspaceId/members/:userId` - Remove member
- `PATCH /api/workspaces/:workspaceId/members/:userId/role` - Update role

### Billing
- `GET /api/billing/subscription` - Get subscription
- `PUT /api/billing/subscription/:id` - Update subscription
- `GET /api/billing/subscription/:subscriptionId/invoices` - List invoices

### Integrations
- `GET /api/integrations/:workspaceId/integrations` - List integrations
- `POST /api/integrations/:workspaceId/integrations` - Create integration
- `GET /api/integrations/:workspaceId/integrations/:id` - Get integration
- `PUT /api/integrations/:workspaceId/integrations/:id` - Update integration
- `DELETE /api/integrations/:workspaceId/integrations/:id` - Delete integration

### AI
- `POST /api/ai/chat` - Chat with Lety AI

## Redis Usage

Redis is used for:
- **Chat sessions**: Active chat state and recent messages
- **Caching**: Project boards, columns, tasks (TTL: 60s)
- **Rate limiting**: Login attempts, AI requests
- **Ephemeral tokens**: Password reset, invites

## Project Structure

```
src/
  config/          # Configuration (env, prisma, redis)
  middlewares/     # Express middlewares
  routes/          # API routes
  controllers/     # Request handlers
  services/        # Business logic
  repositories/    # Data access layer
  types/           # TypeScript types
  utils/           # Utilities
app.ts             # Express app setup
server.ts          # Server entry point

prisma/
  schema.prisma    # Database schema

ai-service/
  services/        # AI service logic
  main.py          # FastAPI app
```

## License

ISC
