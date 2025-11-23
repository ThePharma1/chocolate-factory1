import React from "react";
import choco1 from "../assets/choco1.jpg";
import choco2 from "../assets/choco2.jpg";
import choco3 from "../assets/choco3.jpg";
import choco4 from "../assets/choco4.jpg";

const images = { 1: choco1, 2: choco2, 3: choco3, 4: choco4 };

/*
  Props:
    items: array of products
    addToCart(item)
    admin (boolean)
    toggleStock(productId)
    deleteProduct(productId)
*/

function Gallery({ items, addToCart, admin, toggleStock, deleteProduct }) {
  return (
    <>
      {items.map((item) => {
        const src = item.image || images[item.id] || "";
        return (
          <div className="gallery-item" key={item.id}>
            <img src={src} alt={item.name} />

            <h3>{item.name}</h3>
            <p className="price">${item.price}</p>

            {!item.inStock && <p style={{ color: "red", fontWeight: "bold" }}>Sold Out</p>}

            {item.inStock && (
              <button className="add-btn" onClick={() => addToCart(item)}>
                Add to Cart
              </button>
            )}

            {admin && (
              <div style={{ marginTop: "10px" }}>
                <button onClick={() => toggleStock(item.id)}>
                  {item.inStock ? "Mark Sold Out" : "Mark Available"}
                </button>

                <button
                  onClick={() => {
                    if (window.confirm("Delete product?")) deleteProduct(item.id);
                  }}
                  style={{ marginLeft: 10, background: "red", color: "white" }}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}

export default Gallery;
