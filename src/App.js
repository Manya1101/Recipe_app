// function App() {
//   return (
//     <div>
//       <h1>Recipe Ideas for Taylor 🍳</h1>
//     </div>
//   );
// }

// export default App;


// import React from "react";
// import Header from "./components/Header";

// function App() {
//   return (
//     <div>
//       <Header />
//     </div>
//   );
// }

// export default App;

import React, { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import RecipeList from "./components/RecipeList";

function App() {
  const [recipes, setRecipes] = useState([]);

  const fetchRecipes = async (query) => {
    try {
      // const res = await fetch(
      //   `https://api.edamam.com/search?q=${query}&app_id=YOUR_APP_ID&app_key=YOUR_APP_KEY`
      // );
      const res = await fetch(
      `https://api.edamam.com/search?q=${query}&app_id=e6e8daba&app_key=ae57f793ac7ca3b1cf6e13bb51e39bc1	—`
       );

      const data = await res.json();
      setRecipes(data.hits);
    } catch (error) {
      console.error("Error fetching recipes:", error);
    }
  };

  return (
    <div>
      <Header />
      <SearchBar onSearch={fetchRecipes} />
      <RecipeList recipes={recipes} />
    </div>
  );
}

export default App;


