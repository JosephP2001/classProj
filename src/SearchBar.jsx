export default function SearchBar({ onSearch }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Search by name..."
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}