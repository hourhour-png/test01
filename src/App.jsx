
import { Routes, Route } from "react-router-dom";

import Navbar from "./frontend/user/Navbar.jsx";
import Footer from "./frontend/component/Footer.jsx";

import Auth from "./frontend/user/Login.jsx";
import Home from "./frontend/FD/Home.jsx";
import Products from "./frontend/FD/Products.jsx";
import AboutUs from "./frontend/FD/AboutUs.jsx";
import ProductDetail from "./frontend/FD/ProductDetail.jsx";
import Cart from "./frontend/FD/Cart.jsx";

// NEW: Invoice
import Invoice from "./frontend/FD/Invoice.jsx";

export default function App() {
  return (
    <div>
      {/* NAVBAR */}
      <Navbar />

      {/* PAGES */}
      <Routes>

        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* ABOUT US */}
        <Route path="/about" element={<AboutUs />} />

        {/* PRODUCTS */}
        <Route path="/products" element={<Products />} />

        {/* PRODUCT DETAIL */}
        <Route
          path="/product/:id"
          element={<ProductDetail />}
        />

        {/* CART */}
        <Route path="/cart" element={<Cart />} />

        {/* INVOICE */}
        <Route path="/invoice" element={<Invoice />} />

        {/* CONTACT */}
        <Route path="/contact" element={null} />

        {/* LOGIN */}
        <Route
          path="/login"
          element={
            <Auth
              key="login"
              initialMode="login"
            />
          }
        />

        {/* REGISTER */}
        <Route
          path="/register"
          element={
            <Auth
              key="register"
              initialMode="register"
            />
          }
        />

      </Routes>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
