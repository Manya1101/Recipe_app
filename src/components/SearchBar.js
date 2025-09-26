import React, { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
      console.log("Searching for:", query);
     if (!query) return; 
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} style={{ 
         display: "flex",                
        justifyContent: "center",       
        alignItems: "center",          
        margin: "20px 0",              
        gap: "10px",
     }}
         >
      <input
        type="text"
        placeholder="Enter ingredient"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ 
            padding: "8px",
             width: "250px",
             border: "2px solid #ff4500", 
          borderRadius: "8px",          
          outline: "none",              
          backgroundColor: "#2c2c2c", 
          color: "white",               
          fontSize: "16px",             
          transition: "0.3s ease", 
            }}
       />
      <button
       type="submit"
       style={{ 
        padding: "8px 12px",
        backgroundColor: "#ff4500",
          border: "none",
          borderRadius: "8px",
          color: "white",
          fontSize: "16px",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "background 0.3s, transform 0.2s",
         }}
         onMouseOver={(e) => (e.target.style.backgroundColor = "#e03e00")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#ff4500")}
        onMouseDown={(e) => (e.target.style.transform = "scale(0.95)")}
        onMouseUp={(e) => (e.target.style.transform = "scale(1)")}
         >
        Search
      </button>
    </form>
  );
}

export default SearchBar;

