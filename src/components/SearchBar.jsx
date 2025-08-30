export default function SearchBar({ query, setQuery, onSearch }) {
  return (
    <div className="flex justify-center gap-2 mb-6">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter book title...."
        className="w-64 p-2 border rounded-lg shadow-sm"
      />
      <button
        onClick={onSearch}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Search
      </button>
    </div>
  );
}
