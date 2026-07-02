import axios from "axios";
import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { FaHeart } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import { MdDeleteForever } from "react-icons/md";

function MyRecipes() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const fetchMyRecipes = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      const { data } = await axios.get(`http://localhost:5000/recipe/myrecipes`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setRecipes(data);
    };
    fetchMyRecipes();
  }, []);
  const onEeletRecipe = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/recipe/${id}`);
      setRecipes(recipes.filter((recipe) => recipe._id !== id));
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="recipe-container">
      <h2>My Recipes</h2>
      {recipes.length === 0 && <p>No recipes found</p>}
      <div className="cards-wrapper">
        {recipes?.map((recipe, index) => (
          <div className="recipe-card" key={index}>
            <img className="w-100" src={`http://localhost:5000/public/images/${recipe.coverImage}`} alt="" />
            <h4>{recipe.title}</h4>
            <p>{recipe.ingredients}</p>
            <small>{recipe.instructions}</small>
            <div className="icons">
              <FaHeart />

              <div className="icons-down">
                <a href={`/EditRecipe/${recipe._id}`}>
                  {" "}
                  <FaPenToSquare />
                </a>
                <a>
                  {" "}
                  <MdDeleteForever onClick={() => onEeletRecipe(recipe._id)} />{" "}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyRecipes;
