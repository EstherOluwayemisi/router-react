import React from "react";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import { Routes, Route } from "react-router-dom";
import Contact from "./Pages/Contact";
import Services from "./Pages/Services";
import ProductDetails from "./Components/ProductDetails/ProductDetail";
import Product from "./Components/Product/Product";
const App = () => {
  return (
    <div>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product/>}/>
          <Route path="/ProductDetails/:id" element={<ProductDetails />}/>
          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Services" element={<Services />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
