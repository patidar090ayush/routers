import React from "react";
import Nav from "./Nav";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="w-screen min-h-screen bg-gray-800 text-white px-[10%]">
      <Nav />
      <Outlet />
    </div>
  );
};

export default Layout;
