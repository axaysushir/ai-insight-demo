import { memo, useMemo } from 'react';

function InsightList({ insights, pagination, onLoadMore, searchTerm, sortValue }) {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredInsights = useMemo(() => {
    if (!normalizedSearch) {
      return insights;
    }

    return insights.filter((insight) => {
      const rawText = `${insight.title} ${insight.summary} ${Object.values(insight.metadata).join(' ')}`.toLowerCase();
      return rawText.includes(normalizedSearch);
    });
  }, [insights, normalizedSearch]);

  const sortedInsights = useMemo(() => {
    const sorted = [...filteredInsights];
    if (sortValue === 'title-asc') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortValue === 'title-desc') {
      sorted.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortValue === 'confidence-asc') {
      sorted.sort((a, b) => parseInt(a.metadata.confidence, 10) - parseInt(b.metadata.confidence, 10));
    } else if (sortValue === 'confidence-desc') {
      sorted.sort((a, b) => parseInt(b.metadata.confidence, 10) - parseInt(a.metadata.confidence, 10));
    }
    return sorted;
  }, [filteredInsights, sortValue]);

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2>Insights</h2>
        {pagination && (
          <div className="small-text">
            page {pagination.currentPage} of {pagination.totalPages} · {pagination.totalItems} items
          </div>
        )}
      </div>

      <div className="table-wrapper">
        <table className="insight-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Summary</th>
              <th>Metadata</th>
            </tr>
          </thead>
          <tbody>
            {sortedInsights.map((insight) => (
              <tr key={insight.id} className="insight-row">
                <td>{insight.title}</td>
                <td>{insight.summary}</td>
                <td>
                  <div className="insight-meta">
                    <span>{insight.metadata.source}</span>
                    <span>{insight.metadata.language.toUpperCase()}</span>
                    <span>{insight.metadata.confidence}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagination && pagination.currentPage < pagination.totalPages && (
        <div className="load-more-container">
          <button className="button-primary" type="button" onClick={onLoadMore}>
            Load more
          </button>
        </div>
      )}

      {!sortedInsights.length && <p className="small-text">No insight records match the current search.</p>}
    </div>
  );
}

export default memo(InsightList);
