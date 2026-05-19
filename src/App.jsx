import { Suspense } from "react";
import Loading from "./components/Loading";
import React from "react";
import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
const Dashboard = React.lazy(() => import("./pages/Dashboard"))
import Customers from "./pages/Customers";
import Orders from "./pages/Orders";
import "./assets/tailwind.css";
import NotFound from "./pages/NotFound";
import AuthLayout from "./layouts/AuthLayout";
import MainLayout from "./layouts/MainLayout";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register"; // Sekalian kalau ada Register
import Forgot from "./pages/auth/Forgot";     // Sekalian kalau ada Forgot
function App() {
  return (
    <Suspense fallback={<Loading />}>
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="orders" element={<Orders />} />
        <Route path="customers" element={<Customers />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot" element={<Forgot />} />
      </Route>
    </Routes>
    </Suspense>
  );
}

export default App;
