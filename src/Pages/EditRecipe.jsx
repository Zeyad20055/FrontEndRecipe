import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditRecipe() {
  const [recipe, setRecipe] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const getRecipe = async () => {
      await axios
        .get(`http://localhost:5000/recipe/${id}`)
        .then((res) => {
          let data = res.data;
          setRecipe({
            title: data.title,
            ingredients: data.ingredients.join(", "),
            instructions: data.instructions,
            coverImage: data.coverImage ? data.coverImage : null,
          });
        })
        .catch((err) => {
          console.log(err);
        });
    };
    getRecipe();
  }, [id]);

  const onHandleChange = (e) => {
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

  const onHandleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", recipe.title);
      formData.append("ingredients", recipe.ingredients);
      formData.append("instructions", recipe.instructions);
      if (recipe.coverImage) {
        formData.append("coverImage", recipe.coverImage);
      }
      await axios.put(`http://localhost:5000/recipe/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      navigate("/");
    } catch (error) {
      console.error("Error editing recipe:", error);
      alert("Error editing recipe, please try again");
    }
  };

  return (
    <div>
      <form onSubmit={onHandleSubmit} className="input_form w-50 m-auto">
        <input value={recipe.title || ""} onChange={onHandleChange} className="form-control mt-3" type="text" name="title" placeholder="title" />

        <textarea value={recipe.instructions || ""} onChange={onHandleChange} rows="4" className="form-control mt-3" name="instructions" placeholder="instructions" />

        <textarea value={recipe.ingredients || ""} onChange={onHandleChange} rows="4" className="form-control mt-3" name="ingredients" placeholder="ingredients" />

        <label className="mt-4">Edit Image</label>
        <input onChange={onHandleChange} className="form-control mt-3" type="file" name="coverImage" />

        <button type="submit" className="buttom mt-5 w-100">
          Edit Recipe
        </button>
      </form>
    </div>
  );
}

export default EditRecipe;
