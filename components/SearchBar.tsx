type Props = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
};

export default function SearchBar({ searchTerm, onSearchChange }: Props) {
  return (
    <div className="searchBar">
      <input
        type="text"
        placeholder="Search movies by title..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}