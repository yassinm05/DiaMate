import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import Interface from "./Interface.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Interface />} />
      <Route path="/app" element={<App />} />
    </Routes>
  </BrowserRouter>
);
