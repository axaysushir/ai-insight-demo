import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const aiApi = createApi({
  reducerPath: 'aiApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:8000' }),
  endpoints: (build) => ({
    submitPrompt: build.mutation({
      query: ({ prompt, targetLanguage, contextId, page = 1, pageSize = 10 }) => ({
        url: '/api/prompts',
        method: 'POST',
        params: { page, pageSize },
        body: { prompt, targetLanguage, contextId },
      }),
    }),
  }),
});

export const { useSubmitPromptMutation } = aiApi;
