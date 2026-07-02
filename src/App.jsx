import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home.jsx";
import Navbar from "./Components/Navbar.jsx";
import Footer from "./Components/Footer.jsx";
 import MyRecipes from "./Components/MyRecipes.jsx";
import MyFavRecipes from "./Components/MyFavRecipes.jsx";
import AddRecipe from "./Components/AddRecipe.jsx";
import EditRecipe from "./Pages/EditRecipe.jsx";
 export default function App() {
   return (
     <>
       <BrowserRouter>
         <Navbar />
         <Routes>
           <Route path="/" element={<Home />} />
           <Route path="/myRecipes" element={<MyRecipes />} />
           <Route path="/myFavRecipes" element={<MyFavRecipes />} />
           <Route path="/addRecipe" element={<AddRecipe />} />
           <Route path="/EditRecipe/:id" element={<EditRecipe />} />
         </Routes>
       </BrowserRouter>
       <Footer />
     </>
   );
}
