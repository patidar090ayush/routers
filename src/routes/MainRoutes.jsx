import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";
import Home from "../components/Home";
import Product from "../components/Product";
import Service from "../components/Service";
import About from "../components/About";
import ProductDetails from "../components/ProductDetails";
import ServiceDetails from "../components/ServiceDetails";

const MainRoutes = () => {
  return (
    <Routes>

      {/* Layout Route */}
      <Route path="/" element={<Layout />}>

        <Route index element={<Home />} />

        <Route path="product" element={<Product />} />
        <Route path="product/detail/:name" element={<ProductDetails />} />

        {/* Service Parent */}
        <Route path="service" element={<Service />}>
          <Route path="detail" element={<ServiceDetails />} />
        </Route>

        <Route path="about" element={<About />} />

      </Route>

    </Routes>
  );
};

export default MainRoutes;
