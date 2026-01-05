interface FiltersPanelProps {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

export default function FiltersPanel({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: FiltersPanelProps) {
  return (
    // Updated: bg-light → bg-gray-100, using Tailwind grid instead of Bootstrap
    <div className="p-4 bg-gray-100 rounded-lg mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Search input */}
        <div>
          {/* Updated: form-control → Tailwind classes */}
          <input
            type="text"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Search for character..."
            value={search}
            onChange={e => onSearchChange(e.target.value)}
          />
        </div>

        {/* Status select */}
        <div>
          {/* Updated: form-select → Tailwind classes */}
          <select
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            value={status}
            onChange={e => onStatusChange(e.target.value)}
          >
            <option value="all">All</option>
            <option value="Alive">Alive</option>
            <option value="Dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>
      </div>
    </div>
  );
}