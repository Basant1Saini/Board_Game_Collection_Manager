const GENRES = ['Strategy', 'Party', 'Cooperative', 'Deck-building', 'RPG', 'Abstract'];
const STATUSES = ['owned', 'wishlist', 'played'];

const SearchFilter = ({ filters, onChange }) => {
  const handle = (e) => onChange({ ...filters, [e.target.name]: e.target.value });
  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <div className="flex flex-wrap gap-3 mb-6 items-center">
      <select name="genre" value={filters.genre || ''} onChange={handle}
        className="border rounded px-3 py-1.5 text-sm">
        <option value="">All Genres</option>
        {GENRES.map((g) => <option key={g}>{g}</option>)}
      </select>
      <select name="status" value={filters.status || ''} onChange={handle}
        className="border rounded px-3 py-1.5 text-sm">
        <option value="">All Statuses</option>
        {STATUSES.map((s) => <option key={s} value={s} className="capitalize">{s}</option>)}
      </select>
      <select name="rating" value={filters.rating || ''} onChange={handle}
        className="border rounded px-3 py-1.5 text-sm">
        <option value="">Any Rating</option>
        {[7, 8, 9].map((r) => <option key={r} value={r}>{r}+</option>)}
      </select>
      {hasFilters && (
        <button onClick={() => onChange({})}
          className="text-sm text-gray-500 underline hover:text-red-500">
          Clear filters
        </button>
      )}
    </div>
  );
};

export default SearchFilter;
