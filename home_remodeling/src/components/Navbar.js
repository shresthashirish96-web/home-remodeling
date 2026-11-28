import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
 
function Navbar(){
    return (
        <nav className="navbar">
            <div className="name">
                <span>Home Remodeling</span>
            </div>
            <div className="links">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/service">Service</Link>
                <Link to="/Work">Work</Link>
                <Link to="/Contact">Contact</Link>
            </div>
        </nav>
    )
}

export default Navbar;