from typing import List, Optional
from pydantic import BaseModel, Field, UUID4, field_validator


class PromptRequest(BaseModel):
    prompt: str = Field(..., min_length=1)
    targetLanguage: str = Field(..., min_length=2, max_length=5)
    contextId: Optional[UUID4] = None

    @field_validator("targetLanguage")
    @classmethod
    def normalize_language(cls, value: str) -> str:
        return value.lower().strip()


class InsightMetadata(BaseModel):
    source: str
    language: str
    confidence: str


class Insight(BaseModel):
    id: str
    title: str
    summary: str
    metadata: InsightMetadata


class Pagination(BaseModel):
    currentPage: int
    pageSize: int
    totalPages: int
    totalItems: int


class PromptResponse(BaseModel):
    status: str
    message: Optional[str] = None
    insights: Optional[List[Insight]] = None
    pagination: Optional[Pagination] = None
    contextId: Optional[str] = None
