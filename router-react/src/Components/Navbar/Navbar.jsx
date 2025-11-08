import React from "react";
import "./Navbar.css"
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="Navbar">
      <ul>
        <Link to='/'><li>Home</li></Link>
        <Link to='/About'><li>About</li></Link>
        <Link to='/Contact'><li>Contact</li></Link>
       <Link to='/Services'><li>Services</li></Link> 
          <Link to='/product'><li>Product</li></Link> 
      </ul>
      <button>GET STARTED</button>
    </div>
  );
};

export default Navbar;
