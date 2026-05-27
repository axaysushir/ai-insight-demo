import uuid
from typing import Dict, List, Optional

from fastapi import FastAPI, HTTPException, Query
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from .data import SUPPORTED_LANGUAGES, generate_insights
from .schemas import Pagination, PromptRequest, PromptResponse

app = FastAPI(
    title="AI Middleware API",
    description="A lightweight backend service for prompt validation, clarification handling, and paginated insight responses.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

conversation_store: Dict[str, List[dict]] = {}


def make_pagination(items: List[dict], page: int, page_size: int) -> Pagination:
    total_items = len(items)
    total_pages = max(1, (total_items + page_size - 1) // page_size)
    return Pagination(
        currentPage=page,
        pageSize=page_size,
        totalPages=total_pages,
        totalItems=total_items,
    )


@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc: HTTPException):
    if isinstance(exc.detail, dict):
        return JSONResponse(status_code=exc.status_code, content=exc.detail)
    return JSONResponse(status_code=exc.status_code, content={"error": "INVALID_REQUEST", "message": exc.detail})


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request, exc: RequestValidationError):
    return JSONResponse(
        status_code=422,
        content={
            "error": "VALIDATION_ERROR",
            "message": "Request validation failed",
            "details": exc.errors(),
        },
    )


@app.post("/api/prompts", response_model=PromptResponse)
async def submit_prompt(
    body: PromptRequest,
    page: int = Query(1, ge=1),
    pageSize: int = Query(10, ge=1, le=50),
):
    prompt_text = body.prompt.strip()
    
    if not prompt_text:
        raise HTTPException(
            status_code=400,
            detail={"error": "INVALID_PROMPT", "message": "Prompt is required."},
        )

    if body.targetLanguage not in SUPPORTED_LANGUAGES:
        raise HTTPException(
            status_code=400,
            detail={"error": "INVALID_LANGUAGE", "message": "Target language is not supported."},
        )

    word_count = len(prompt_text.split())
    if len(prompt_text) < 15 or word_count < 3:
        return PromptResponse(
            status="NEEDS_CLARIFICATION",
            message="Please provide more details before generating insights. Use at least 15 characters and 3 words.",
            contextId=str(body.contextId) if body.contextId else None,
        )

    context_id = str(body.contextId or uuid.uuid4())
    if context_id not in conversation_store:
        conversation_store[context_id] = generate_insights(prompt_text, body.targetLanguage)

    insights = conversation_store[context_id]
    pagination = make_pagination(insights, page, pageSize)
    page_start = (page - 1) * pageSize
    page_items = insights[page_start : page_start + pageSize]

    return PromptResponse(
        status="SUCCESS",
        insights=page_items,
        pagination=pagination,
        contextId=context_id,
    )
