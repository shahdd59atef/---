import { Search } from 'lucide-react';
import '../styles/Blog.css';

const SearchBar = ({ onSearch }) => {
  return (
    <div className="relative w-full max-w-md">
      <input
        type="text"
        placeholder="ابحث في المقالات..."
        className="search-input w-full px-4 py-3 pl-12 font-tajawal"
        onChange={(e) => onSearch(e.target.value)}
      />
      <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
    </div>
  );
};

export default SearchBar;
