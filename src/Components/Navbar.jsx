import React, { useEffect, useState } from "react";
import logo from "../assets/loggo.jpg";
import Model from "../Components/Model";
import InputForm from "../Components/InputForm";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    const syncAuth = () => {
      setIsLogin(!!localStorage.getItem("token"));
    };
    window.addEventListener("storage", syncAuth);
    return () => window.removeEventListener("storage", syncAuth);
  }, []);

  const checklogin = () => {
    if (isLogin) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setIsLogin(false);
    } else {
      setIsOpen(true);
    }
  };

  const closeModel = () => {
    setIsOpen(false);
    setIsLogin(!!localStorage.getItem("token"));
  };

  const handleProtectedLink = (e) => {
    if (!isLogin) {
      e.preventDefault();
      setIsOpen(true);
    }
  };

  return (
    <>
      <header>
        <nav className="navbar navbar-expand-lg">
          <div className="container-fluid">
            {/* Logo */}
            <a className="navbar-brand" href="/Home">
              <img src={logo} alt="Logo" className="logo-img" />
            </a>

            {/* Hamburger Toggler */}
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* Nav Links */}
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto align-items-center">
                <li className="nav-item">
                  <a className="nav-link" href="/Home">
                    Home
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href={isLogin ? "/myRecipes" : "#"} onClick={handleProtectedLink}>
                    My Recipes
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href={isLogin ? "/myFavRecipes" : "#"} onClick={handleProtectedLink}>
                    Favourites
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="/Contact">
                    Contact
                  </a>
                </li>

                <li className="nav-item">
                  <button onClick={checklogin} className="button  ms-3">
                    {isLogin ? "Logout" : "Login"}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>

      {/* Login Modal */}
      {isOpen && (
        <Model onClose={closeModel}>
          <InputForm />
        </Model>
      )}
    </>
  );
}

export default Navbar;
