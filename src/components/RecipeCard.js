import React from "react";

function RecipeCard({ recipe }) {
  return (
    <div style={{ 
     border: "1px solid #fff",
     borderRadius: "8px", 
     overflow: "hidden", 
     backgroundColor: "#1e1e1e", 
        color: "white",           
        boxShadow: "0 4px 12px rgba(0,0,0,0.6)", 
        transition: "transform 0.2s",
        }}>
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        style={{ width: "100%", height: "200px", objectFit: "cover" }}
      />
      <div style={{ padding: "15px", textAlign: "center" }}>
       {/* </div>  <div style={{ padding: "10px" }}> */}
        <h3>{recipe.strMeal}</h3>
    
        <a
          href={`https://www.themealdb.com/meal/${recipe.idMeal}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            padding: "10px 20px",
            backgroundColor: "#ff4500",
            color: "white",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "bold",
            transition: "background 0.3s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#e03e00")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "#ff4500")
          }
        >
          View Recipe
        </a>
      </div>

    </div>
  );
}

export default RecipeCard;

