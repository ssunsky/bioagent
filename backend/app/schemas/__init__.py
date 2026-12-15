from datetime import datetime

from pydantic import BaseModel, Field


class Citation(BaseModel):
    source: str
    section: str | None = None
    snippet: str | None = None


class Recommendation(BaseModel):
    name: str
    title: str | None = None
    category: str | None = None
    description: str | None = None
    score: float | None = None
    reason: str | None = None
    inputs: list[str] = Field(default_factory=list)
    outputs: list[str] = Field(default_factory=list)
    tech_types: list[str] = Field(default_factory=list)


class SkillInfo(BaseModel):
    name: str
    title: str | None = None
    domain: str | None = None
    version: str | None = None
    status: str | None = None
    description: str | None = None


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=4000)
    conversation_id: str | None = None
    module: str | None = Field(default=None, description="可选：限定到某个分析模块")


class ChatResponse(BaseModel):
    answer: str
    citations: list[Citation] = Field(default_factory=list)
    conversation_id: str
    trace_id: str | None = None
    route: str | None = None
    recommendations: list[Recommendation] = Field(default_factory=list)
    skills: list[SkillInfo] = Field(default_factory=list)


class DocumentInfo(BaseModel):
    filename: str
    size: int
    uploaded_at: datetime


class JobInfo(BaseModel):
    id: str
    tool: str
    status: str
    created_at: datetime
    message: str | None = None
