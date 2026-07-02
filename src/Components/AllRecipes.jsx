import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaHeart } from "react-icons/fa";

function AllRecipes() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/recipe")
      .then((response) => {
        setRecipes(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="recipe-container">
      <h2>All Recipes</h2>

      <div className="cards-wrapper">
        {recipes?.map((recipe, index) => (
          <div className="recipe-card" key={index}>
            <img className="w-100 " src={`http://localhost:5000/public/images/${recipe.coverImage}`} alt="" />
            <h4>{recipe.title}</h4>
            <p>{recipe.ingredients}</p>
            <small>{recipe.instructions}</small>
            <div className="icons">
              <FaHeart />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AllRecipes;
