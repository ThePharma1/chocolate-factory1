import React from "react";

/*
  Props:
    cart: array of { cartId, id, name, price, image }
    removeItem(cartId)
    checkout()
*/

function Cart({ cart, removeItem, checkout }) {
  const total = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);

  return (
    <section className="cart-page">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <div className="cart-item" key={item.cartId}>
                <img
                  src={item.image || item.img}
                  alt={item.name}
                  className="cart-thumb"
                />
                <div className="cart-item-info">
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.cartId)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Total: ${total}</h3>
            <button className="checkout-btn" onClick={checkout}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;