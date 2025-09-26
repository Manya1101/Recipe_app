import React from "react";

function RecipeCard({ recipe }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "15px",
        margin: "10px",
        width: "250px",
        textAlign: "center",
        boxShadow: "0px 2px 5px rgba(0,0,0,0.1)"
      }}
    >
      <img
        src={recipe.image}
        alt={recipe.label}
        style={{ width: "100%", borderRadius: "8px" }}
      />
      <h3>{recipe.label}</h3>
      <a href={recipe.url} target="_blank" rel="noopener noreferrer">
        View Recipe
      </a>
    </div>
  );
}

export default RecipeCard;
