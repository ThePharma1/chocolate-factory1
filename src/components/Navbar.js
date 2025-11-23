import React from "react";
import { FaShoppingCart } from "react-icons/fa";
import logo from "../assets/logo.png";

/*
  Props:
    cartCount
    setPage(page)
    user
    logout()
    searchValue
    setSearchValue(value)
*/

function Navbar({ cartCount, setPage, user, logout, searchValue, setSearchValue }) {
  return (
    <nav className="navbar" style={{ alignItems: "center" }}>
      <div
        className="nav-left"
        onClick={() => setPage("home")}
        style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
      >
        <img src={logo} alt="Swisse Chocolate Logo" className="nav-logo" />
      </div>

      <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
        <input
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Search creations..."
          aria-label="Search creations"
          style={{
            width: "50%",
            maxWidth: 420,
            padding: "8px 12px",
            borderRadius: 8,
            border: "1px solid #ddd",
            outline: "none",
            background: "#ffffff",
            boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
            fontSize: 14,
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") setPage("creations");
          }}
        />
      </div>

      <div className="nav-right" style={{ alignItems: "center", display: "flex", gap: 8 }}>
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("creations")}>Our Creations</button>
        <button onClick={() => setPage("reviews")}>Reviews</button>

        <div
          className="cart-icon"
          onClick={() => setPage("cart")}
          style={{ display: "inline-flex", alignItems: "center", marginLeft: 8, cursor: "pointer" }}
        >
          <FaShoppingCart />
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </div>

        {!user ? (
          <button onClick={() => setPage("auth")} style={{ marginLeft: 12 }}>
            Login / Sign up
          </button>
        ) : (
          <>
            <span style={{ marginLeft: 12, fontSize: 14 }}>{user.email}</span>
            <button onClick={logout} style={{ marginLeft: 8 }}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;