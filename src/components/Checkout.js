import React, { useState } from "react";

/*
  Props:
    cart: array
    submitOrder(order)
    goHome()
*/

function Checkout({ cart, submitOrder, goHome }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = () => {
    if (!name.trim() || !phone.trim() || !location.trim()) {
      return alert("Please fill all fields.");
    }

    const order = {
      id: Date.now().toString(),
      customer: {
        name: name.trim(),
        phone: phone.trim(),
        location: location.trim(),
      },
      items: cart,
      total: cart.reduce((s, i) => s + Number(i.price || 0), 0),
      createdAt: new Date().toISOString(),
    };

    submitOrder(order);
  };

  return (
    <section className="checkout">
      <h2>Delivery Information</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <input
        type="text"
        placeholder="Delivery Location / Address"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <div className="checkout-actions">
        <button className="order-btn" onClick={handleSubmit}>
          Complete Order
        </button>

        <button className="back-btn" onClick={goHome}>
          Back to Shop
        </button>
      </div>
    </section>
  );
}

export default Checkout;
