import { memo } from 'react';

function SearchSortBar({ searchTerm, onSearchChange, sortValue, onSortChange }) {
  return (
    <div className="search-bar">
      <input
        type="search"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Filter insights by keyword or source..."
        className="input-field"
      />
      <select value={sortValue} onChange={(event) => onSortChange(event.target.value)} className="select-field">
        <option value="title-asc">Title A–Z</option>
        <option value="title-desc">Title Z–A</option>
        <option value="confidence-asc">Confidence ↑</option>
        <option value="confidence-desc">Confidence ↓</option>
      </select>
    </div>
  );
}

export default memo(SearchSortBar);
