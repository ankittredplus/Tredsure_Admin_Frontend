import "./SearchBar.css";
import { FiSearch } from "react-icons/fi";
import { useState } from "react";

const SearchBar = ({ events = [], setFilteredEvents }) => {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (!value) {
      setFilteredEvents(events);
      return;
    }

    const filtered = events.filter((event) =>
      event.title.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredEvents(filtered);
  };

  return (
    <div className="calendar-search">

      <FiSearch className="search-icon" />

      <input
        type="text"
        placeholder="Search here..."
        value={query}
        onChange={handleSearch}
      />

    </div>
  );
};

export default SearchBar;