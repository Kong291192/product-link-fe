import { useState } from 'react';

const SearchFilter = ({ 
  onSearch, 
  onFilterChange, 
  filters = {}, 
  platforms = [], 
  categories = [],
  showExpanded = true
}) => {
  const [expanded, setExpanded] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const searchParams = {
      q: formData.get('search') || '',
      platform: formData.get('platform') || '',
      category: formData.get('category') || '',
      minPrice: formData.get('minPrice') || '',
      maxPrice: formData.get('maxPrice') || '',
      sortBy: formData.get('sortBy') || 'newest'
    };
    
    onSearch(searchParams);
  };

  const handleFilterSubmit = (filterType, value) => {
    onFilterChange(filterType, value);
  };

  return (
    <div className="w-full">
      {/* Search Bar */}
      <form onSubmit={handleSearchSubmit} className="mb-4">
        <div className="flex w-full items-center rounded-xl bg-white dark:bg-input-dark shadow-sm dark:shadow-none border border-gray-200 dark:border-white/5 h-12 transition-all focus-within:ring-2 focus-within:ring-primary/50">
          <div className="flex items-center justify-center pl-4 pr-2 text-gray-400 dark:text-gray-500">
            <span className="material-symbols-outlined">search</span>
          </div>
          <input 
            type="text"
            name="search"
            placeholder="Search products..."
            defaultValue={filters.q || ''}
            className="flex-1 bg-transparent border-none text-base font-medium text-slate-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-0 p-0 h-full" 
          />
        </div>
      </form>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button 
          className={`flex h-9 items-center justify-center px-4 rounded-full text-sm font-medium transition-transform active:scale-95 ${
            !filters.platform && !filters.category ? 'bg-primary text-white' : 'bg-white dark:bg-input-dark border border-gray-200 dark:border-white/5 text-slate-600 dark:text-gray-300'
          }`}
          onClick={() => {
            onFilterChange('platform', '');
            onFilterChange('category', '');
          }}
        >
          All
        </button>
        
        {platforms.map((platform) => (
          <button
            key={platform.name}
            className={`flex h-9 items-center gap-2 px-4 rounded-full text-sm font-medium whitespace-nowrap active:scale-95 transition-transform ${
              filters.platform === platform.name 
                ? 'bg-primary text-white' 
                : 'bg-white dark:bg-input-dark border border-gray-200 dark:border-white/5 text-slate-600 dark:text-gray-300'
            }`}
            onClick={() => handleFilterSubmit('platform', platform.name)}
          >
            <span 
              className="size-3 rounded-full" 
              style={{ backgroundColor: platform.color }}
            ></span>
            {platform.displayName || platform.name}
          </button>
        ))}
        
        {categories.map((category) => (
          <button
            key={category._id}
            className={`flex h-9 items-center px-4 rounded-full text-sm font-medium whitespace-nowrap active:scale-95 transition-transform ${
              filters.category === category.name 
                ? 'bg-primary text-white' 
                : 'bg-white dark:bg-input-dark border border-gray-200 dark:border-white/5 text-slate-600 dark:text-gray-300'
            }`}
            onClick={() => handleFilterSubmit('category', category.name)}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Expanded Filters */}
      {showExpanded && (
        <div className={`transition-all duration-300 ${expanded ? 'max-h-96' : 'max-h-10'}`}>
          <button 
            className="w-full flex items-center justify-between py-2 text-primary font-medium"
            onClick={() => setExpanded(!expanded)}
          >
            <span>Advanced Filters</span>
            <span className={`material-symbols-outlined transition-transform ${expanded ? 'rotate-180' : ''}`}>
              keyboard_arrow_down
            </span>
          </button>
          
          {expanded && (
            <div className="mt-4 p-4 bg-white dark:bg-surface-dark rounded-lg border border-gray-200 dark:border-gray-700 space-y-4">
              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Price Range</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    name="minPrice"
                    placeholder="Min"
                    defaultValue={filters.minPrice || ''}
                    className="flex-1 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:ring-primary focus:border-primary"
                  />
                  <input
                    type="number"
                    name="maxPrice"
                    placeholder="Max"
                    defaultValue={filters.maxPrice || ''}
                    className="flex-1 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:ring-primary focus:border-primary"
                  />
                </div>
              </div>
              
              {/* Sort By */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Sort By</label>
                <select
                  name="sortBy"
                  defaultValue={filters.sortBy || 'newest'}
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:ring-primary focus:border-primary"
                >
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name">Name A-Z</option>
                </select>
              </div>
              
              <button
                type="submit"
                form="searchForm"
                className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-2 px-4 rounded-lg transition-colors"
              >
                Apply Filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchFilter;