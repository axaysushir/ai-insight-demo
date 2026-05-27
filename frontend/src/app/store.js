import { configureStore } from '@reduxjs/toolkit';
import { aiApi } from '../features/api/aiApi.js';
import promptReducer from '../features/prompt/promptSlice.js';

export const store = configureStore({
  reducer: {
    [aiApi.reducerPath]: aiApi.reducer,
    prompt: promptReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(aiApi.middleware),
});
