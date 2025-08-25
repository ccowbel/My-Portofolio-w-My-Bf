// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Me from "./pages/Me";
import MyBF from "./pages/MyBf";  // pastikan file MyBF.jsx
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <nav style={{ padding: "20px", background: "#eee" }}>
      <Link to="/me" style={{ margin: "10px" }}>Me</Link>
      <Link to="/mybf" style={{ margin: "10px" }}>My BF</Link>
    </nav>

    <Routes>
      <Route path="/me" element={<Me />} />
      <Route path="/mybf" element={<MyBF />} />
    </Routes>
  </BrowserRouter>
);
