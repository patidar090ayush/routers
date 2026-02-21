import React from "react";
import Nav from "./components/Nav";
import MainRoutes from "./routes/Mainroutes.jsx";


const App = () => {
  return (
   <div className="w-screen min-h-screen bg-gray-800 text-white px-[10%]">

   
      <MainRoutes />
    </div>
  );
};

export default App;
