import React, { useState, useMemo } from "react";

const FilteringListEfficiently = () => {
  const [search, setSearch] = useState("");

  const items = ["apple", "banana", "orange", "Mango"];

  const filterItems = useMemo(() => {
    return items.filter((item) =>
      item.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div>
      <h2>Search Fruits</h2>

      <input
        type="text"
        placeholder="Search Fruits"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filterItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default FilteringListEfficiently;