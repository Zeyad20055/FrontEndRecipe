import React from "react";
import image_2 from "../assets/image_2.jpg";
import { useNavigate } from "react-router-dom";
import "../App.css";
import AllRecipes from "../Components/AllRecipes";
import { useState } from "react";
import Model from "../Components/Model";
import InputForm from "../Components/InputForm";
function Home() {
  const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

  const addRecipies = () => {
    let token = localStorage.getItem("token");
    if (token) {
      navigate("/addrecipe");
    } else {
      setIsOpen(true);
    }
  };

  const closeModel = () => {
    setIsOpen(false);
  };
  return (
    <div>
      <section className="home">
        <div className="left">
          <h1> Share Your Favorite Recipes With the World</h1>
          <p>Join our community of food lovers and share your favorite recipes with the world!</p>
          <button onClick={addRecipies}> Share Your Recipes</button>
        </div>
        <div className="right">
          <img className="recipe-image" src={image_2} width="350px" height="350px" alt="Recipe" />
        </div>
      </section>
      <div className="bg">
        <svg viewBox="0 24 150 28" preserveAspectRatio="none">
          <defs>
            <linearGradient id="g1782385631507">
              <stop stop-color="#e86b17"></stop>
              <stop offset="1" stop-color="#ff7300"></stop>
            </linearGradient>
            <path id="w" d="M -160 40 L -72 30 L 16 40 L 104 30 L 192 40 L 192 80 L -160 80 Z"></path>
          </defs>
          <g>
            <use href="#w" xlink:href="#w" x="48" y="0" fill="url(#g1782385631507)" opacity="0.3"></use>
            <use href="#w" xlink:href="#w" x="54" y="3" fill="url(#g1782385631507)" opacity="0.4"></use>
            <use href="#w" xlink:href="#w" x="60" y="6" fill="url(#g1782385631507)" opacity="0.5"></use>
            <use href="#w" xlink:href="#w" x="66" y="9" fill="url(#g1782385631507)" opacity="0.6000000000000001"></use>
          </g>
        </svg>
      </div>
      {isOpen && (
        <Model onClose={closeModel}>
          <InputForm />
        </Model>
      )}
      <AllRecipes />
    </div>
  );
}

export default Home;
