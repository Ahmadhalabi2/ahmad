import React, { useState, useEffect } from "react";
import AppLogo from "../../components/app-logo";
import "./style.css";
import searchIcon from "../../../assets/images/search button.png";
import heartIcon from "../../../assets/images/heart.png";
import cartIcon from "../../../assets/images/cart.png";
import user from "../../../assets/images/user.svg";
import Icon from "../../../assets/images/Vector (4).svg";
import info from "../../../assets/images/user (1).svg";
import order from "../../../assets/images/Group.svg";
import cancel from "../../../assets/images/icon-cancel.svg";
import rate from "../../../assets/images/Icon-Reviews.svg";
import logout from "../../../assets/images/Icon-logout.svg";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useCart } from "../../hooks/useCart";

interface Product {
  id: number;
  title: string;
  price: number;
  images: string[];
}

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isSearchPopupOpen, setIsSearchPopupOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [popularProducts, setPopularProducts] = useState<Product[]>([]);
  const location = useLocation();
  const navigate = useNavigate();
  const { cartItems, wishlistItems } = useCart();

  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    };
    checkLogin();
    window.addEventListener("storage", checkLogin);
    window.addEventListener("userLogin", checkLogin);
    window.addEventListener("userLogout", checkLogin);
    return () => {
      window.removeEventListener("storage", checkLogin);
      window.removeEventListener("userLogin", checkLogin);
      window.removeEventListener("userLogout", checkLogin);
    };
  }, []);

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/products")
      .then((res) => res.json())
      .then((data: Product[]) => {
        const cleanProducts = data.filter(
          (p: Product) =>
            p.images &&
            p.images.length > 0 &&
            p.images[0]?.startsWith("https") &&
            !p.images[0]?.includes("placeimg.com")
        );
        setProducts(cleanProducts);

        // Get random popular products
        const shuffled = [...cleanProducts].sort(() => 0.5 - Math.random());
        setPopularProducts(shuffled.slice(0, 3));
      });
  }, []);

  // Change popular products every time popup opens
  const handlePopupOpen = () => {
    setIsSearchPopupOpen(true);
    if (products.length > 0) {
      const shuffled = [...products].sort(() => 0.5 - Math.random());
      setPopularProducts(shuffled.slice(0, 3));
    }
  };

  useEffect(() => {
    if (searchValue.trim()) {
      const filtered = products
        .filter((product: Product) =>
          product.title.toLowerCase().includes(searchValue.toLowerCase())
        )
        .slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchValue, products]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    window.dispatchEvent(new Event("userLogout"));
    setIsLoggedIn(false);
    setIsProfileDropdownOpen(false);
    navigate("/home");
  };

  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/sign-up";
  return (
    <>
      <div className="promo-banner">
        <div className="promo-text">
          <p>
            Summer Sale Buy 2 Get 1 Free Express Delivery-Off 50%!
            <Link to="/not-found-page">
              Shop Now
            </Link>
          </p>
        </div>
      
 <div className="language-container">
          <select
            className="language-select"
            aria-label="Language selector"
          >
            <option value="en">English</option>
            <option value="ar">عربي</option>
          </select>

          <div className="icon-1">
            <img src={Icon} className="icon" alt="" />
          </div>
        </div>
      </div>

      <div className="main-navbar">
        <AppLogo className="app-logo" />
        <button
          className="hamburger"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
        <nav>
          <ul className={`nav-links ${isMenuOpen ? "open" : ""}`}>
            <li>
              <Link
                to="/home"
                className={location.pathname === "/home" ? "active" : ""}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={location.pathname === "/contact" ? "active" : ""}
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={location.pathname === "/about" ? "active" : ""}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/sign-up"
                className={location.pathname === "/sign-up" ? "active" : ""}
              >
                Sign Up
              </Link>
            </li>
          </ul>
        </nav>
        <div className="right-section">
          <div className={`search-container ${isAuthPage ? "auth-page" : ""}`}>
            <input
              type="search"
              className="search-input"
              placeholder="What are you looking for?"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onFocus={handlePopupOpen}
            />
            <img
              src={searchIcon}
              className="search-icon"
              alt="Search"
              onClick={handlePopupOpen}
              style={{ cursor: "pointer" }}
            />

            {isSearchPopupOpen && (
              <div
                className="search-popup-overlay"
                onClick={() => setIsSearchPopupOpen(false)}
              >
                <div
                  className="search-popup"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="search-popup-header">
                    <input
                      type="search"
                      className="search-popup-input"
                      placeholder="What are you looking for?"
                      value={searchValue}
                      onChange={(e) => setSearchValue(e.target.value)}
                      autoFocus
                    />
                    <button
                      className="search-popup-close"
                      onClick={() => setIsSearchPopupOpen(false)}
                    >
                      ×
                    </button>
                  </div>

                  <div className="search-popup-content">
                    {searchValue.trim() ? (
                      suggestions.length > 0 ? (
                        <>
                          <h4>Search Results</h4>
                          {suggestions.map((product) => (
                            <Link
                              key={product.id}
                              to={`/details/${product.id}`}
                              className="search-result-item"
                              onClick={() => setIsSearchPopupOpen(false)}
                            >
                              <img
                                src={product.images[0]}
                                alt={product.title}
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.src =
                                    "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2RkZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjEwIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Tm88L3RleHQ+PC9zdmc+";
                                }}
                              />
                              <div>
                                <span className="result-title">
                                  {product.title}
                                </span>
                                <span className="result-price">
                                  ${product.price}
                                </span>
                              </div>
                            </Link>
                          ))}
                        </>
                      ) : (
                        <p className="no-results">No products found</p>
                      )
                    ) : (
                      <>
                        <h4>Popular Products</h4>
                        {popularProducts.map((product) => (
                          <Link
                            key={product.id}
                            to={`/details/${product.id}`}
                            className="search-result-item"
                            onClick={() => setIsSearchPopupOpen(false)}
                          >
                            <img
                              src={product.images[0]}
                              alt={product.title}
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src =
                                  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2RkZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjEwIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Tm88L3RleHQ+PC9zdmc+";
                              }}
                            />
                            <div>
                              <span className="result-title">
                                {product.title}
                              </span>
                              <span className="result-price">
                                ${product.price}
                              </span>
                            </div>
                          </Link>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
          {!isAuthPage && (
            <div className="icons-container">
              <Link to="/wishlist" className="icon-btn" aria-label="Favorites">
                <img
                  src={heartIcon}
                  className={`favorites-icon ${wishlistItems.length > 0 ? "active" : ""}`}
                  alt="Favorites"
                />
                {wishlistItems.length > 0 && (
                  <span className="counter">{wishlistItems.length}</span>
                )}
              </Link>

              <Link to="/cart" className="icon-btn" aria-label="Cart">
                <img src={cartIcon} className="cart-icon" alt="Cart" />
                {cartItems.length > 0 && (
                  <span className="counter">{cartItems.length}</span>
                )}
              </Link>
              {isLoggedIn && (
                <div className="profile-container">
                  <button
                    className="icon-btn"
                    onClick={toggleProfileDropdown}
                    aria-label="Profile"
                  >
                    <img src={user} className="user" alt="" />
                  </button>
                  {isProfileDropdownOpen && (
                    <div className="profile-dropdown">
                      <ul>
                        <li>
                          <button onClick={() => navigate("/profile")}>
                            <img src={info} className="menu-icon" alt="" />{" "}
                            Manage My Account
                          </button>
                        </li>
                        <li>
                          <button onClick={() => navigate("/orders")}>
                            <img src={order} className="menu-icon" alt="" />{" "}
                            My Orders
                          </button>
                        </li>
                        <li>
                          <button onClick={() => navigate("/cancellations")}>
                            <img src={cancel} className="menu-icon" alt="" />{" "}
                            My Cancellations
                          </button>
                        </li>
                        <li>
                          <button onClick={() => navigate("/reviews")}>
                            <img src={rate} className="menu-icon" alt="" />{" "}
                            My Reviews
                          </button>
                        </li>
                        <li>
                          <button onClick={handleLogout}>
                            <img src={logout} className="menu-icon" alt="" />{" "}
                            Logout
                          </button>
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
