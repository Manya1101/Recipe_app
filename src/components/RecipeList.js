// import React from "react";
// import RecipeCard from "./RecipeCard";

// function RecipeList({ recipes }) {

//     if (!recipes || recipes.length === 0) {
//      return <p style={{ textAlign: "center", marginTop: "20px" }}>No recipes found.</p>;
//     }

//   return (
//     <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
//       {recipes.map((recipe, index) => (
//         <RecipeCard key={index} recipe={recipe.recipe} />
//       ))}
//     </div>
//   );
// }

// export default RecipeList;
// src/components/RecipeList.js
import React from "react";
import RecipeCard from "./RecipeCard";

function RecipeList({ recipes }) {
  if (!recipes || recipes.length === 0) {
    return <p style={{ textAlign: "center", marginTop: "20px" }}>No recipes found.</p>;
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        padding: "20px",
      }}
    >
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.idMeal} recipe={recipe} />
      ))}
    </div>
  );
}

export default RecipeList;

