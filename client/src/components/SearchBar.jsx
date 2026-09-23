import { useState } from "react";
import { useNavigate } from "react-router-dom";
const SearchBar = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const handleChange = (e) => {
    setSearch(e.target.value);
  };
  const handleSearch = () => {
    if (!search) return;
    navigate(`/filter-products?search=${encodeURIComponent(search)}`);
  };
  return (
    <div className="pt-4 px-4 flex justify-center items-center gap-2">
      <input
        type="text"
        name="search"
        placeholder="Search Here..."
        value={search}
        onChange={handleChange}
        className="
        outline-none
        border
        border-gray-300
        focus:border-green-500
        focus:ring-2
        focus:ring-green-200
        px-3
        rounded-lg
        h-10
        w-full
        max-w-[500px]
        transition-all
        duration-200
      "
      />

      <button
        className="
        bg-green-600
        hover:bg-green-700
        active:scale-95
        px-5
        h-10
        rounded-lg
        text-white
        cursor-pointer
        transition-all
        duration-200
        whitespace-nowrap
      "
        onClick={handleSearch}
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
