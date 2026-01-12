import os
from typing import List, Dict, Any, Optional
from langchain_openai import ChatOpenAI
from langchain.schema import HumanMessage, SystemMessage, AIMessage
from langchain.prompts import ChatPromptTemplate, MessagesPlaceholder
from pydantic import BaseModel
from models import ChatRequest, ChatResponse, AIAction

class AIService:
    def __init__(self):
        api_key = os.getenv("AI_API_KEY")
        model_name = os.getenv("AI_MODEL_NAME", "gpt-4")
        
        if not api_key:
            raise ValueError("AI_API_KEY environment variable is required")
        
        self.llm = ChatOpenAI(
            model_name=model_name,
            temperature=0.7,
            openai_api_key=api_key,
        )
        
        self.system_prompt = """You are Lety, an AI assistant for Letwrk, a minimal AI-powered project workspace.
You help users manage their projects, tasks, and workspace efficiently.

Your capabilities:
- Answer questions about tasks, projects, and workspace
- Suggest task improvements and organization
- Help with project planning and context management
- Provide insights based on project data

Be concise, helpful, and focused on productivity. You can suggest actions like creating tasks, updating tasks, or organizing the workspace."""

    async def process_chat(self, request: ChatRequest) -> ChatResponse:
        # Build context from tasks and contexts
        context_text = self._build_context(request.tasks, request.contexts)
        
        # Build messages
        messages = [
            SystemMessage(content=self.system_prompt),
        ]
        
        # Add context if available
        if context_text:
            messages.append(SystemMessage(content=f"Project Context:\n{context_text}"))
        
        # Add chat history
        for msg in request.chatHistory[-10:]:  # Last 10 messages
            if msg.role == "user":
                messages.append(HumanMessage(content=msg.content))
            elif msg.role == "assistant":
                messages.append(AIMessage(content=msg.content))
        
        # Add current user message
        messages.append(HumanMessage(content=request.message))
        
        # Call LLM
        try:
            response = self.llm.invoke(messages)
            assistant_message = response.content
            
            # Extract actions (simplified - in production, use structured output)
            actions = self._extract_actions(assistant_message, request)
            
            return ChatResponse(
                assistantMessage=assistant_message,
                actions=actions
            )
        except Exception as e:
            raise Exception(f"Error processing chat: {str(e)}")
    
    def _build_context(self, tasks: List, contexts: List) -> str:
        context_parts = []
        
        if tasks:
            context_parts.append("Tasks:")
            for task in tasks[:20]:  # Limit to 20 tasks
                task_str = f"- {task.title} ({task.status}, {task.columnName})"
                if task.description:
                    task_str += f": {task.description[:100]}"
                context_parts.append(task_str)
        
        if contexts:
            context_parts.append("\nContext Items:")
            for ctx in contexts[:10]:  # Limit to 10 contexts
                context_parts.append(f"- {ctx.title} ({ctx.type}): {ctx.content[:200]}")
        
        return "\n".join(context_parts)
    
    def _extract_actions(self, message: str, request: ChatRequest) -> List[AIAction]:
        # Simplified action extraction
        # In production, use structured output or function calling
        actions = []
        
        # Example: Detect task creation intent
        if any(keyword in message.lower() for keyword in ["create task", "add task", "new task"]):
            actions.append(AIAction(
                type="create_task",
                payload={"suggested": True}
            ))
        
        # Example: Detect task update intent
        if any(keyword in message.lower() for keyword in ["update", "change", "modify"]):
            if request.selectedTaskId:
                actions.append(AIAction(
                    type="update_task",
                    payload={"taskId": request.selectedTaskId, "suggested": True}
                ))
        
        return actions
