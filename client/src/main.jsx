import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

// pages
import App from "./App.jsx";
import Login from "./Login.jsx";

// admin
import AdminLayout from "./AdminLayout.jsx";
import AdminDashboard from "./AdminDashboard.jsx";
import AdminGroups from "./AdminGroups.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>

        {/* หน้าเว็บหลัก */}
        <Route path="/" element={<App />} />

        {/* login */}
        <Route path="/login" element={<Login />} />

        {/* admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="groups" element={<AdminGroups />} />
        </Route>

      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);