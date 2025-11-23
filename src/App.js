import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Creations from "./components/Creations";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import AuthPage from "./components/AuthPage";

import choco1 from "./assets/choco1.jpg";
import choco2 from "./assets/choco2.jpg";
import choco3 from "./assets/choco3.jpg";
import choco4 from "./assets/choco4.jpg";

import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [searchValue, setSearchValue] = useState("");

  const [products, setProducts] = useState([
    { id: 1, name: "Chocolate Truffles", price: 4, inStock: true, image: choco1 },
    { id: 2, name: "Caramel Delight", price: 5, inStock: true, image: choco2 },
    { id: 3, name: "Dark Cocoa Bites", price: 6, inStock: false, image: choco3 },
    { id: 4, name: "Hazelnut Heaven", price: 5, inStock: true, image: choco4 },
  ]);

  // Add to cart — attach a unique cartId so removal is unambiguous
  const addToCart = (item) => {
    if (!item.inStock) return alert("This item is SOLD OUT.");
    const cartItem = { ...item, cartId: `${Date.now()}-${Math.random()}` };
    setCart((prev) => [...prev, cartItem]);
  };

  // Remove by cartId (unique identifier for the cart entry)
  const removeItem = (cartId) => {
    setCart((prev) => prev.filter((it) => it.cartId !== cartId));
  };

  const submitOrder = (order) => {
    alert("Order submitted! Thank you.");
    setCart([]);
    setPage("home");
  };

  // AUTH
  const handleLogin = (email, password) => {
    // simple demo auth — replace with real auth in production
    if (email === "admin@swisse.com" && password === "1234") {
      setUser({ email, role: "worker" });
      setPage("home");
      return { ok: true };
    }

    setUser({ email, role: "customer" });
    setPage("home");
    return { ok: true };
  };

  const handleSignup = (email, password, role) => {
    setUser({ email, role });
    setPage("home");
    return { ok: true };
  };

  const handleLogout = () => setUser(null);

  // ADMIN actions
  const addProduct = (newProduct) =>
    setProducts((prev) => [...prev, { ...newProduct, id: Date.now() }]);

  const updateProduct = (id, updates) =>
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));

  const deleteProduct = (id) => setProducts((prev) => prev.filter((p) => p.id !== id));

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <div className="App">
      <Navbar
        cartCount={cart.length}
        setPage={setPage}
        user={user}
        logout={handleLogout}
        searchValue={searchValue}
        setSearchValue={setSearchValue}
      />

      {page === "auth" && (
        <AuthPage onLogin={handleLogin} onSignup={handleSignup} back={() => setPage("home")} />
      )}

      {page === "home" && (
        <>
          <Header />
          <About />

          <section className="gallery-section">
            <h2>Our Creations</h2>
            <div className="home-gallery">
              <Gallery items={products} addToCart={addToCart} />
            </div>
          </section>
        </>
      )}

      {page === "creations" && (
        <Creations
          products={filteredProducts}
          allProducts={products}
          addToCart={addToCart}
          isAdmin={user && user.role === "worker"}
          addProduct={addProduct}
          updateProduct={updateProduct}
          deleteProduct={deleteProduct}
          setPage={setPage}
        />
      )}

      {page === "reviews" && <Reviews />}
      {page === "cart" && <Cart cart={cart} removeItem={removeItem} checkout={() => setPage("checkout")} />}
      {page === "checkout" && <Checkout cart={cart} submitOrder={submitOrder} goHome={() => setPage("home")} />}

      <Footer />
    </div>
  );
}

export default App;
