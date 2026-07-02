import React, { useState } from "react";
import axios from "axios";

function InputForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    let endpoint = isSignUp ? "register" : "signin";

    await axios
      .post(`http://localhost:5000/user/${endpoint}`, { email, password })
      .then((response) => {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        setSuccess(response.data.message);
      })
      .catch((error) => {
        setError(error.response?.data?.message || "Something went wrong");
      });
  };

  return (
    <>
      <form className="input_form" onSubmit={handleSubmit}>
        <input onChange={(e) => setEmail(e.target.value)} className="form-control mt-3" type="email" placeholder="Email" />

        <input onChange={(e) => setPassword(e.target.value)} className="form-control mt-3" type="password" placeholder="Password" />

        <div className="text-center">
          <button type="submit" className="button mt-5 w-100">
            {isSignUp ? "Sign Up" : "Log In"}
          </button>
        </div>

        {success !== "" && <h5 className="success">{success}</h5>}
        {error !== "" && <h5 className="error">{error}</h5>}

        <p onClick={() => setIsSignUp(!isSignUp)} className="mt-5">
          {isSignUp ? "Already have an account?" : "Create an account"}
        </p>
      </form>
    </>
  );
}

export default InputForm;
