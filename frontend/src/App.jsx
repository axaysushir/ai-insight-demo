import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PromptForm from './components/PromptForm.jsx';
import SearchSortBar from './components/SearchSortBar.jsx';
import InsightList from './components/InsightList.jsx';
import { useSubmitPromptMutation } from './features/api/aiApi.js';
import { appendInsights, resetState, setError, setRequest, setResponse } from './features/prompt/promptSlice.js';

function App() {
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');
  const [sortValue, setSortValue] = useState('title-asc');
  const [submitPrompt, { isLoading }] = useSubmitPromptMutation();

  const promptState = useSelector((state) => state.prompt);
  const { insights, pagination, contextId, request, status, error, validationDetails } = promptState;

  useEffect(() => {
    const timeout = window.setTimeout(() => setDebouncedTerm(searchTerm), 300);
    return () => window.clearTimeout(timeout);
  }, [searchTerm]);

  async function handleSubmit(form) {
    dispatch(setRequest(form));
    try {
      const result = await submitPrompt({ ...form, page: 1, pageSize: 10 }).unwrap();
      dispatch(setResponse(result));
    } catch (networkError) {
      const payload = networkError?.data || networkError || {};
      dispatch(setError(payload));
    }
  }

  async function handleLoadMore() {
    if (!pagination || !request) {
      return;
    }

    try {
      const result = await submitPrompt({
        prompt: request.prompt,
        targetLanguage: request.targetLanguage,
        contextId,
        page: pagination.currentPage + 1,
        pageSize: 10,
      }).unwrap();
      dispatch(appendInsights(result));
    } catch (networkError) {
      const payload = networkError?.data || networkError || {};
      dispatch(setError(payload));
    }
  }

  function renderStatus() {
    if (error) {
      return <span className="status-pill status-error">Error: {error}</span>;
    }

    if (status === 'pending' || isLoading) {
      return <span className="status-pill status-warning">Request in progress</span>;
    }

    if (promptState.response?.status === 'NEEDS_CLARIFICATION') {
      return <span className="status-pill status-warning">Needs clarification</span>;
    }

    if (promptState.response?.status === 'SUCCESS') {
      return <span className="status-pill status-success">Success</span>;
    }

    return null;
  }

  return (
    <div className="app-shell">
      <header className="page-header">
        <div>
          <h1>AI Middleware Client</h1>
          <p className="small-text">Submit a prompt, review insights, and manage pagination with client-side filtering.</p>
        </div>
        <div>{renderStatus()}</div>
      </header>

      {validationDetails?.length > 0 && (
        <div className="card" style={{ marginBottom: 20 }}>
          <h3>Validation details</h3>
          <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
            {JSON.stringify(validationDetails, null, 2)}
          </pre>
        </div>
      )}

      <div className="grid-two">
        <PromptForm onSubmit={handleSubmit} loading={isLoading} />

        <div className="card">
          <h2>Request summary</h2>
          {request ? (
            <div>
              <p>
                <strong>Prompt:</strong> {request.prompt}
              </p>
              <p>
                <strong>Language:</strong> {request.targetLanguage}
              </p>
              <p>
                <strong>Conversation ID:</strong> {contextId || 'new'}
              </p>
            </div>
          ) : (
            <p className="small-text">Enter a prompt to see validation, request state, and response persistence.</p>
          )}
          <button type="button" className="button-primary" onClick={() => dispatch(resetState())} style={{ marginTop: 12 }}>
            Reset session
          </button>
        </div>
      </div>

      {promptState.response?.status === 'NEEDS_CLARIFICATION' && (
        <div className="card" style={{ marginTop: 20 }}>
          <h3>Please provide more detail</h3>
          <p>{promptState.response.message}</p>
        </div>
      )}

      {insights.length > 0 && (
        <div style={{ marginTop: 24 }}>
          <SearchSortBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            sortValue={sortValue}
            onSortChange={setSortValue}
          />
          <InsightList
            insights={insights}
            pagination={pagination}
            onLoadMore={handleLoadMore}
            searchTerm={debouncedTerm}
            sortValue={sortValue}
          />
        </div>
      )}
    </div>
  );
}

export default App;
