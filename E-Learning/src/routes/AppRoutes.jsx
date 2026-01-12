import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../page/Home";
import MainLayout from "../layout/MainLayout";
import About from "../page/About";

const AppRoutes = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About/>} />

        </Route>
      </Routes>
    </>
  );
};

export default AppRoutes;
