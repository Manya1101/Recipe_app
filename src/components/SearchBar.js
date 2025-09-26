// import React, { useState } from "react";

// function SearchBar({ onSearch }) {
//   const [query, setQuery] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (query.trim() === "") return;
//     onSearch(query);
//   //  setQuery(""); // clear input after search
//   };

//   return (
//     <form onSubmit={handleSubmit} className="search-bar">
//       <input
//         type="text"
//         placeholder="Search recipes..."
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//       />
//       <button type="submit">Search</button>
//     </form>
//   );
// }

// export default SearchBar;
// src/components/SearchBar.js
import React, { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
      console.log("Searching for:", query);
     if (!query) return; 
    onSearch(query);
    // setQuery(""); // optional: clear input after search
  };

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: "center", margin: "20px 0" }}>
      <input
        type="text"
        placeholder="Enter ingredient (e.g., chicken)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "8px", width: "250px" }}
      />
      <button type="submit" style={{ padding: "8px 12px", marginLeft: "10px" }}>
        Search
      </button>
    </form>
  );
}

export default SearchBar;

