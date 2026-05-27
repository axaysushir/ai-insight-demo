import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  request: null,
  response: null,
  insights: [],
  pagination: null,
  contextId: null,
  status: 'idle',
  error: null,
  validationDetails: null,
};

const promptSlice = createSlice({
  name: 'prompt',
  initialState,
  reducers: {
    setRequest(state, action) {
      state.request = action.payload;
      state.status = 'pending';
      state.error = null;
      state.validationDetails = null;
    },
    setResponse(state, action) {
      const data = action.payload;
      state.response = data;
      state.insights = data.insights || [];
      state.pagination = data.pagination || null;
      state.contextId = data.contextId || null;
      state.status = data.status || 'success';
      state.error = null;
      state.validationDetails = null;
    },
    appendInsights(state, action) {
      const { insights, pagination } = action.payload;
      state.insights = [...state.insights, ...(insights || [])];
      state.pagination = pagination || state.pagination;
      state.status = 'success';
    },
    setError(state, action) {
      state.error = action.payload.message || action.payload || null;
      state.validationDetails = action.payload.details || null;
      state.status = 'failed';
    },
    resetState() {
      return initialState;
    },
  },
});

export const { setRequest, setResponse, appendInsights, setError, resetState } = promptSlice.actions;
export default promptSlice.reducer;
