import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
function AddRecipe() {
  const [recipe, setRecipe] = useState({});
  const navigate = useNavigate();
  const onHandleChange = (e) => {
    console.log(e.target.files);
    let val;
    if (e.target.name === "ingredients") {
      val = e.target.value.split(",");
    } else if (e.target.name === "coverImage") {
      val = e.target.files[0];
    } else {
      val = e.target.value;
    }
    setRecipe((prev) => ({ ...prev, [e.target.name]: val }));
  };
  const onHandlSuubmit = async (e) => {
    e.preventDefault();
    console.log(recipe);

    try {
      const formData = new FormData();
      formData.append("title", recipe.title);
      formData.append("ingredients", recipe.ingredients);
      formData.append("instructions", recipe.instructions);
      if (recipe.coverImage) {
        formData.append("coverImage", recipe.coverImage);
      }
      console.log("Sending recipe data:", recipe);
      await axios.post("http://localhost:5000/recipe", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        },
      });
      navigate("/");
    } catch (error) {
      console.error("Error adding recipe , please try again:", error);
      alert("Error adding recipe , please try again");
    }
  };
  return (
    <div>
      <form onSubmit={onHandlSuubmit} className="input_form  w-50 m-auto">
        <input onChange={onHandleChange} className="form-control mt-3" type="taxt" name="title" placeholder="title" />

        <textarea onChange={onHandleChange} rows="4" className="form-control mt-3" type="taxt" name="instructions" placeholder="instructions" />

        <textarea onChange={onHandleChange} rows="4" className="form-control mt-3" type="taxt" name="ingredients" placeholder="ingredients" />
        <label htmlFor="mt-4"> Add Image</label>
        <input onChange={onHandleChange} className="form-control mt-3" type="file" name="coverImage" placeholder="image url" />

        <button type="submit" className="buttom mt-5 w-100">
          Add Recipe
        </button>
      </form>
    </div>
  );
}

export default AddRecipe;
