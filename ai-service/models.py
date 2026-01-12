from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class TaskContext(BaseModel):
    id: str
    title: str
    description: Optional[str] = None
    status: str
    priority: Optional[str] = None
    columnName: str

class ContextItem(BaseModel):
    id: str
    title: str
    content: str
    type: str

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    userId: str
    projectId: Optional[str] = None
    message: str
    tasks: List[TaskContext] = []
    contexts: List[ContextItem] = []
    chatHistory: List[ChatMessage] = []
    selectedTaskId: Optional[str] = None
    selectedContextIds: List[str] = []

class AIAction(BaseModel):
    type: str
    payload: Dict[str, Any]

class ChatResponse(BaseModel):
    assistantMessage: str
    actions: List[AIAction]
