**Frontend (React, JavaScript)**

**Objective:** Build an application that demonstrates your ability to manage complex state, optimize performance, and structure a scalable React codebase. Focus on Architecture & Code quality.

**What will you build:**

The application is a UI client for an AI-powered middleware API.

Users submit prompts to an AI service, review responses, and handle clarification or pagination states returned by the backend.

**Part 1: Prompt Submission & Validation**

Build a page where users can submit a request to the backend.

**Requirements**

*   Create a form with:
    *   Prompt (text input)
    *   Target Language (dropdown, e.g. en, es, fr)
*   Use schema-based validation (Use Yup or Zod)
    *   Disable the submit button until inputs are valid
*   On submit:
    *   Call the backend API endpoint (e.g. POST)
    *   Store request and response data in global state

**Backend Response Handling**

Your UI must handle different backend responses:

*   **Success:** Render the returned insights
*   **NEEDS\_CLARIFICATION:** Show a clear message asking the user to provide more details
*   **Error (4xx):** Display structured error messages

**Part 2: Results Display, Pagination & Performance**

Assume the backend returns an array of insight objects.

**Requirements**

*   Display insights in a **list or table**
*   Handle **pagination metadata** returned by the backend
    *   Support “Load more” or paginated navigation. Decide if you have to handle this in the FE or BE.
*   Implement:
    *   **Client-side search** (filter by insight text or metadata)
    *   **Sorting** (A–Z, Z–A by title or content)
*   Search input must be **debounced**

**Performance & Architecture Expectations**

*   Use RTK Query effectively (caching, loading, error states)
*   Avoid unnecessary re-renders when filtering or paginating
*   Keep components small and responsibilities clear
*   Use memoization where appropriate
*   Clean separation between:
    *   API logic
    *   UI components
    *   State management

**Backend/BFF (Python/.Net)**

**Overview:** Build a **middleware API service** that sits between a frontend client and an AI/LLM service. Don’t have to call any LLM’s, use dummy data stored in local storage or DB.

**Problem:** Build a backend API that accepts user prompts, validates requests, decides whether an AI call should be made, and returns structured responses.

**Core Requirements**

**1.API Endpoint**

Create a **POST endpoint** (REST or Fast API) that accepts the following input:

*   prompt (string, required): User’s query
*   targetLanguage (string, required): ISO language code (e.g. en, de, fr)
*   contextId (optional, UUID): Used to track ongoing conversations

**2\. Validation & Error Handling**

*   Validate all inputs strictly
*   If prompt is missing or empty, return a proper **4xx** response
*   If targetLanguage is unsupported, return a **4xx** response
*   Error responses should be **structured**, for example:
*   {
*   "error": "INVALID\_LANGUAGE",
*   "message": "Target language is not supported"
*   }

If the prompt is **too short** (e.g. fewer than 5 characters) or clearly lacks context:

*   Do **not** call the AI service
*   Return a response indicating clarification is needed, for example:
*   {
*   "status": "NEEDS\_CLARIFICATION",
*   "message": "Please provide more details"
*   }

This logic should happen **before** any downstream call.

**3\. AI Response Handling & Pagination**

Include pagination if the result count is more than 10.