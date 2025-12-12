import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createRoot } from "react-dom/client";
import "./index.css";
import Home from "./components/Home.jsx";
import Products from "./components/Products.jsx";
import Cart from "./components/Cart.jsx";
import Orders from "./components/Orders.jsx";
import Login from "./components/Login.jsx";
import Admin from "./components/Admin.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";


createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/products' element={<Products />} />
      <Route path='/cart' element={<Cart />} />
      <Route path='/orders' element={
        <ProtectedRoute>
          <Orders />
        </ProtectedRoute>
      } />
      <Route path='/admin' element={
        <ProtectedRoute>
          <Admin />
        </ProtectedRoute>
      } />
      <Route path='/login' element={<Login />} />
    </Routes>
  </BrowserRouter>
);