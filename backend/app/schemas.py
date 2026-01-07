from pydantic import BaseModel, Field
from datetime import datetime
from typing import Literal


TodoStatus = Literal["planned", "in_progress", "done"]


class TodoBase(BaseModel):
    title: str = Field(..., max_length=200)


class TodoCreate(TodoBase):
    pass


class TodoUpdate(BaseModel):
    status: TodoStatus


class TodoResponse(BaseModel):
    id: int
    title: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True


class TodoListResponse(BaseModel):
    todos: list[TodoResponse]

