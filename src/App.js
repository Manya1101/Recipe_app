
// import React, { useState } from "react";
// import Header from "./components/Header";
// import SearchBar from "./components/SearchBar";
// import RecipeList from "./components/RecipeList";

// function App() {
//   const [recipes, setRecipes] = useState([]);

//   const fetchRecipes = async (query) => {
//      if (!query) return;

//     // try {
//     //   // if (!query) return;
//     //   const res = await fetch(
//     //   `https://api.edamam.com/search?q=${query}&app_id=e6e8daba&app_key=ae57f793ac7ca3b1cf6e13bb51e39bc1`
//     //    );
//       try {
//             const res = await fetch(
//        `https://cors-anywhere.herokuapp.com/https://api.edamam.com/search?q=${query}&app_id=e6e8daba&app_key=ae57f793ac7ca3b1cf6e13bb51e39bc1&to=12`
//             );
//       const data = await res.json();
//       console.log(data);
//      // setRecipes(data.hits);
//      if (data.hits) {
//       setRecipes(data.hits);
//     } else {
//       setRecipes([]);
//     }
//     } catch (error) {
//       console.error("Error fetching recipes:", error);
//        setRecipes([]);
//     }
//   };

//   return (
//     <div>
//       <Header />
//       <SearchBar onSearch={fetchRecipes} />
//       <RecipeList recipes={recipes} />
//     </div>
//   );
// }

// export default App;

// src/App.js
import React, { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import RecipeList from "./components/RecipeList";

function App() {
  const [recipes, setRecipes] = useState([]);

  const fetchRecipes = async (query) => {
    if (!query) return;

    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${query}`
      );
      const data = await res.json();
      console.log("Fetched data:", data);
      if (data.meals) {
        setRecipes(data.meals);
      } else {
        setRecipes([]);
      }
    } catch (error) {
      console.error("Error fetching recipes:", error);
      setRecipes([]);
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


