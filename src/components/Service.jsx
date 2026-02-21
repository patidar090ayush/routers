import React from "react";
import { Outlet, useNavigate } from "react-router-dom";

const Service = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1 className="text-4xl font-thin mb-3">Service Page</h1>

      <button
        onClick={() => navigate("detail")}
        className="bg-white text-black px-4 py-2 rounded"
      >
        More Details
      </button>

      <hr className="my-10"/>
      <div className="pb-20">
       <Outlet />
       </div>

    </div>
  );
};

export default Service;
