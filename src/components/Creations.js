import React, { useState } from "react";

/*
  Props:
    products: filtered array to display
    allProducts: full products list (not used heavily here but kept for admin)
    addToCart(item)
    isAdmin (boolean)
    addProduct(obj)
    updateProduct(id, updates)
    deleteProduct(id)
    setPage(page)
*/

function Creations({
  products,
  allProducts,
  addToCart,
  isAdmin,
  addProduct,
  updateProduct,
  deleteProduct,
  setPage,
}) {
  const [localAddOpen, setLocalAddOpen] = useState(false);

  const openAddForm = () => setLocalAddOpen(true);
  const closeAddForm = () => setLocalAddOpen(false);

  const handleAdd = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = (fd.get("name") || "").trim();
    const price = Number(fd.get("price"));
    const image = (fd.get("image") || "").trim();

    if (!name || !price) {
      return alert("Please provide name and price.");
    }

    addProduct({ name, price, inStock: true, image });
    closeAddForm();
  };

  const handleEdit = (product) => {
    const newName = prompt("New product name", product.name);
    if (!newName) return;

    const newPriceRaw = prompt("New price", String(product.price));
    if (newPriceRaw === null) return;

    const newPrice = Number(newPriceRaw);
    if (Number.isNaN(newPrice)) return alert("Price must be a number.");

    updateProduct(product.id, { name: newName.trim(), price: newPrice });
  };

  const handleToggleStock = (product) =>
    updateProduct(product.id, { inStock: !product.inStock });

  return (
    <section className="gallery-section" style={{ paddingBottom: 40 }}>
      <h2>Our Creations</h2>

      {isAdmin && (
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 12 }}>
          <button className="add-btn" onClick={openAddForm}>
            + Add Product
          </button>
          <button onClick={() => setPage("home")}>Back to Home</button>
        </div>
      )}

      {products.length === 0 ? (
        <p style={{ textAlign: "center", color: "#d32f2f", fontWeight: 600 }}>
          No product found.
        </p>
      ) : (
        <div className="home-gallery" style={{ justifyContent: "flex-start" }}>
          {products.map((item) => (
            <div className="gallery-item" key={item.id} style={{ width: 240 }}>
              <img
                src={item.image || ""}
                alt={item.name}
                style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 8 }}
              />
              <h3>{item.name}</h3>
              <p className="price">${item.price}</p>

              {!item.inStock ? (
                <p style={{ color: "red", fontWeight: 700 }}>Sold Out</p>
              ) : (
                <button className="add-btn" onClick={() => addToCart(item)}>
                  Add to Cart
                </button>
              )}

              {isAdmin && (
                <div style={{ marginTop: 8 }}>
                  <button onClick={() => handleEdit(item)} style={{ marginRight: 8 }}>
                    Edit
                  </button>

                  <button onClick={() => handleToggleStock(item)} style={{ marginRight: 8 }}>
                    {item.inStock ? "Mark Sold Out" : "Mark Available"}
                  </button>

                  <button
                    onClick={() => {
                      if (window.confirm("Delete product?")) deleteProduct(item.id);
                    }}
                    style={{ background: "#d32f2f", color: "#fff" }}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {isAdmin && localAddOpen && (
        <div
          style={{
            maxWidth: 680,
            margin: "18px auto 40px",
            padding: 16,
            background: "#fff",
            borderRadius: 12,
            boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ textAlign: "center" }}>Add New Product</h3>

          <form onSubmit={handleAdd} style={{ display: "grid", gap: 10 }}>
            <input name="name" placeholder="Product name" />
            <input name="price" type="number" placeholder="Price $" />
            <input name="image" placeholder="Image URL (optional)" />
            <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
              <button type="submit" className="add-btn">
                Add Product
              </button>
              <button type="button" onClick={closeAddForm} style={{ background: "#9e9e9e", color: "#fff" }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}

export default Creations;
