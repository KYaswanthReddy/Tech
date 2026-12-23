import { CATEGORIES } from '../api';

export default function FilterBar({
  category,
  onCategoryChange,
  search,
  onSearchChange,
  sort,
  onSortChange,
}) {
  return (
    <div className="filter-bar">
      <div className="category-pills" role="tablist" aria-label="Filter updates by category">
        {CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={category === item}
            className={`pill ${category === item ? 'active' : ''}`}
            onClick={() => onCategoryChange(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="filter-controls">
        <input
          type="search"
          className="input search-input"
          placeholder="Search updates or tags..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search tech updates"
        />
        <select
          className="select sort-select"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort tech updates"
        >
          <option value="latest">Latest</option>
          <option value="popular">Most Liked</option>
        </select>
      </div>
    </div>
  );
}
