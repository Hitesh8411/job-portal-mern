function SearchBar({ onSearch, onFilter }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 w-full max-w-2xl mx-auto">
      <div className="relative flex-1">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Job title, company..."
          onChange={(e) => onSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent shadow-sm transition-all text-gray-700 placeholder-gray-400"
        />
      </div>
      <select
        onChange={(e) => onFilter(e.target.value)}
        className="py-3 px-4 rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent shadow-sm text-gray-700 transition-all"
      >
        <option value="">All Types</option>
        <option value="Full-time">Full-time</option>
        <option value="Remote">Remote</option>
        <option value="Part-time">Part-time</option>
      </select>
    </div>
  );
}

export default SearchBar;
