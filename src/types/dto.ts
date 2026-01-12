// Auth DTOs
export interface RegisterDTO {
  email: string;
  password: string;
  name?: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface AuthResponseDTO {
  user: {
    id: string;
    email: string;
    name: string | null;
  };
  accessToken: string;
  refreshToken: string;
}

// User DTOs
export interface UpdateUserDTO {
  name?: string;
  avatarUrl?: string;
}

export interface ChangePasswordDTO {
  currentPassword: string;
  newPassword: string;
}

// Workspace DTOs
export interface CreateWorkspaceDTO {
  name: string;
  description?: string;
}

export interface UpdateWorkspaceDTO {
  name?: string;
  description?: string;
}

// Project DTOs
export interface CreateProjectDTO {
  name: string;
  description?: string;
  color?: string;
}

export interface UpdateProjectDTO {
  name?: string;
  description?: string;
  color?: string;
}

// Column DTOs
export interface CreateColumnDTO {
  name: string;
  position: number;
}

export interface UpdateColumnDTO {
  name?: string;
  position?: number;
}

// Task DTOs
export interface CreateTaskDTO {
  title: string;
  description?: string;
  position: number;
  priority?: string;
  dueDate?: string;
}

export interface UpdateTaskDTO {
  title?: string;
  description?: string;
  position?: number;
  priority?: string;
  status?: string;
  dueDate?: string;
  columnId?: string;
}

export interface MoveTaskDTO {
  columnId: string;
  position: number;
}

// Context DTOs
export interface CreateContextDTO {
  title: string;
  content: string;
  type: string;
  metadata?: Record<string, unknown>;
}

export interface UpdateContextDTO {
  title?: string;
  content?: string;
  type?: string;
  metadata?: Record<string, unknown>;
}

// Chat DTOs
export interface ChatMessageDTO {
  role: 'user' | 'assistant' | 'system';
  content: string;
  metadata?: Record<string, unknown>;
}

export interface ChatRequestDTO {
  message: string;
  projectId?: string;
  sessionId?: string;
}

// Team DTOs
export interface InviteMemberDTO {
  email: string;
  role?: string;
}

// Billing DTOs
export interface UpdateSubscriptionDTO {
  plan: string;
}

// AI DTOs
export interface AIAction {
  type: string;
  payload: Record<string, unknown>;
}

export interface AIResponseDTO {
  assistantMessage: string;
  actions: AIAction[];
}
