import React from "react";
import { NavLink } from "react-router-dom";

const Nav = () => {
  return (
    <div className="flex justify-center gap-10 p-10">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/product">Product</NavLink>
      <NavLink to="/service">Service</NavLink>
      <NavLink to="/about">About</NavLink>
    </div>
  );
};

export default Nav;
