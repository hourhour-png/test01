import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { products } from "../data/ProductsData";
import logo from "./logo.png";
import "./Navbar.css";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/products" },
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const categoriesRef = useRef(null); // សម្រាប់ click outside
  const location = useLocation();
  const navigate = useNavigate();

  const categories = [...new Set(products.map((product) => product.category))];

  // ===== CART COUNT =====
  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("electronic_cart") || "[]");
      setCartCount(cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0));
    };

    updateCartCount();
    window.addEventListener("cartUpdated", updateCartCount);
    return () => window.removeEventListener("cartUpdated", updateCartCount);
  }, []);

  // ===== CLICK OUTSIDE TO CLOSE CATEGORIES =====
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (categoriesRef.current && !categoriesRef.current.contains(event.target)) {
        setCategoriesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  const closeAllMenus = () => {
    setMenuOpen(false);
    setCategoriesOpen(false);
    setProfileOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/products?search=${encodeURIComponent(search.trim())}`);
    setSearch("");
    closeAllMenus();
  };

  return (
    <nav className="navbar">
      {/* LOGO */}
      <Link to="/" className="navbar-logo" onClick={closeAllMenus}>
        <div className="logo-info">
          <img src={logo} alt="ElectroShop Logo" />
          <div className="logo-text">
            <h2>
              ELEC<span>TRO</span> STORE
            </h2>
            <small>POWER YOUR DIGITAL WORLD</small>
          </div>
        </div>
      </Link>

      {/* NAVIGATION */}
      <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={location.pathname === link.path ? "active-link" : ""}
            onClick={closeAllMenus}
          >
            {link.name}
          </Link>
        ))}

        {/* CATEGORIES */}
        <div className="nav-categories" ref={categoriesRef}>
          <button
            type="button"
            className={`categories-btn ${categoriesOpen ? "active" : ""}`}
            onClick={() => setCategoriesOpen((prev) => !prev)}
            aria-expanded={categoriesOpen}
          >
            Categories
            <span className={`arrow ${categoriesOpen ? "open" : ""}`}>▾</span>
          </button>

          {categoriesOpen && (
            <div className="categories-dropdown">
              {categories.map((category) => (
                <Link
                  key={category}
                  to={`/products?category=${encodeURIComponent(category)}`}
                  onClick={closeAllMenus}
                >
                  {category}
                </Link>
              ))}
              <Link to="/products" className="view-all" onClick={closeAllMenus}>
                View All Products
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="navbar-right">
        <form className="navbar-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search product"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" aria-label="Search">
            <span className="material-symbols-outlined">search</span>
          </button>
        </form>

        <Link to="/cart" className="cart-btn" onClick={closeAllMenus} aria-label="Cart">
          <span className="material-symbols-outlined cart-icon">shopping_bag</span>
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </Link>

        <div className="profile-wrapper">
          <button
            type="button"
            className={`profile-btn ${profileOpen ? "selected" : ""}`}
            onClick={() => setProfileOpen(!profileOpen)}
            aria-expanded={profileOpen}
          >
            <span>Account</span>
            <span className="material-symbols-outlined">account_circle</span>
          </button>

          {profileOpen && (
            <div className="profile-dropdown">
              <div className="profile-header">
                <div className="profile-avatar">
                  <span className="material-symbols-outlined">person</span>
                </div>
                <div>
                  <h3>Welcome</h3>
                  <p>Guest user</p>
                </div>
              </div>
              <div className="profile-content">
                <p>Sign in to manage your orders, wishlist and personal information.</p>
                <Link to="/login" className="login-btn" onClick={closeAllMenus}>
                  Login / Sign In
                </Link>
                <Link to="/register" className="register-btn" onClick={closeAllMenus}>
                  Create New Account
                </Link>
              </div>
              <div className="profile-footer">
                <Link to="/cart" onClick={closeAllMenus}>
                  Track My Orders →
                </Link>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => {
            setMenuOpen(!menuOpen);
            setCategoriesOpen(false);
          }}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
