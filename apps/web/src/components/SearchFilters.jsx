import { useMemo } from 'react';
import { X } from 'lucide-react';

export default function SearchFilters({ filters, onFilterChange, publications }) {
  const filterOptions = useMemo(() => {
    if (!publications || publications.length === 0) {
      return {
        organisms: [],
        experimentTypes: [],
        themes: []
      };
    }

    // Extract unique organisms
    const organisms = [...new Set(
      publications
        .filter(pub => pub.organism)
        .map(pub => pub.organism.trim())
    )].sort();

    // Extract unique experiment types
    const experimentTypes = [...new Set(
      publications
        .filter(pub => pub.experiment_type)
        .map(pub => pub.experiment_type.trim())
    )].sort();

    // Extract unique themes
    const themes = [...new Set(
      publications
        .filter(pub => pub.themes && pub.themes.length > 0)
        .flatMap(pub => pub.themes.filter(theme => theme))
    )].sort();

    return {
      organisms,
      experimentTypes,
      themes
    };
  }, [publications]);

  const handleFilterChange = (key, value) => {
    onFilterChange({
      ...filters,
      [key]: value
    });
  };

  const clearFilter = (key) => {
    handleFilterChange(key, '');
  };

  const clearAllFilters = () => {
    onFilterChange({
      organism: '',
      experimentType: '',
      theme: '',
      dateRange: ''
    });
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== '');

  return (
    <div className="space-y-4">
      {/* Filter Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {/* Organism Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Organism
          </label>
          <div className="relative">
            <select
              value={filters.organism}
              onChange={(e) => handleFilterChange('organism', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="">All organisms</option>
              {filterOptions.organisms.map(organism => (
                <option key={organism} value={organism}>
                  {organism}
                </option>
              ))}
            </select>
            {filters.organism && (
              <button
                onClick={() => clearFilter('organism')}
                className="absolute right-8 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Experiment Type Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Experiment Type
          </label>
          <div className="relative">
            <select
              value={filters.experimentType}
              onChange={(e) => handleFilterChange('experimentType', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="">All experiments</option>
              {filterOptions.experimentTypes.map(type => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {filters.experimentType && (
              <button
                onClick={() => clearFilter('experimentType')}
                className="absolute right-8 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Theme Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Research Theme
          </label>
          <div className="relative">
            <select
              value={filters.theme}
              onChange={(e) => handleFilterChange('theme', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="">All themes</option>
              {filterOptions.themes.map(theme => (
                <option key={theme} value={theme}>
                  {theme}
                </option>
              ))}
            </select>
            {filters.theme && (
              <button
                onClick={() => clearFilter('theme')}
                className="absolute right-8 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Date Range Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Publication Year
          </label>
          <div className="relative">
            <select
              value={filters.dateRange}
              onChange={(e) => handleFilterChange('dateRange', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="">All years</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="2021">2021</option>
              <option value="2020">2020</option>
              <option value="2019">2019</option>
              <option value="2018">2018</option>
              <option value="2017">2017</option>
              <option value="2016">2016</option>
              <option value="2015">2015</option>
              <option value="older">Before 2015</option>
            </select>
            {filters.dateRange && (
              <button
                onClick={() => clearFilter('dateRange')}
                className="absolute right-8 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-gray-700">Active filters:</span>
          
          {filters.organism && (
            <span className="inline-flex items-center space-x-1 px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
              <span>Organism: {filters.organism}</span>
              <button
                onClick={() => clearFilter('organism')}
                className="text-green-600 hover:text-green-800"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}

          {filters.experimentType && (
            <span className="inline-flex items-center space-x-1 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
              <span>Experiment: {filters.experimentType}</span>
              <button
                onClick={() => clearFilter('experimentType')}
                className="text-blue-600 hover:text-blue-800"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}

          {filters.theme && (
            <span className="inline-flex items-center space-x-1 px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full">
              <span>Theme: {filters.theme}</span>
              <button
                onClick={() => clearFilter('theme')}
                className="text-purple-600 hover:text-purple-800"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}

          {filters.dateRange && (
            <span className="inline-flex items-center space-x-1 px-3 py-1 bg-orange-100 text-orange-800 text-sm rounded-full">
              <span>Year: {filters.dateRange}</span>
              <button
                onClick={() => clearFilter('dateRange')}
                className="text-orange-600 hover:text-orange-800"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}

          <button
            onClick={clearAllFilters}
            className="text-sm text-gray-500 hover:text-gray-700 underline"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Filter Summary */}
      <div className="text-sm text-gray-600">
        {filterOptions.organisms.length > 0 && (
          <span className="mr-4">
            {filterOptions.organisms.length} organisms available
          </span>
        )}
        {filterOptions.experimentTypes.length > 0 && (
          <span className="mr-4">
            {filterOptions.experimentTypes.length} experiment types available
          </span>
        )}
        {filterOptions.themes.length > 0 && (
          <span>
            {filterOptions.themes.length} research themes available
          </span>
        )}
      </div>
    </div>
  );
}