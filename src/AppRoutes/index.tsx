import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import HomePage from "../Components/HomePage";

export const AppRoutes: React.FC = () => (
  <Routes>
    <Route path="*" element={<HomePage />} />
  </Routes>
);

export const AppRouterProvider: React.FC = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);
