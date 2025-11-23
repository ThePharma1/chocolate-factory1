import React, { useState } from "react";

function Reviews() {
  const [reviews, setReviews] = useState([
    { id: 1, text: "Absolutely delicious! The best chocolate I’ve ever had.", author: "Sarah K." },
    { id: 2, text: "The packaging and taste were both top-notch!", author: "Omar D." },
    { id: 3, text: "Their dark chocolate truffles are heavenly!", author: "Lina R." },
  ]);

  const [newReview, setNewReview] = useState("");
  const [newAuthor, setNewAuthor] = useState("");

  const handleAddReview = () => {
    if (!newReview.trim() || !newAuthor.trim()) return alert("Please fill both fields!");
    const review = { id: Date.now(), text: newReview.trim(), author: newAuthor.trim() };
    setReviews((prev) => [...prev, review]);
    setNewReview("");
    setNewAuthor("");
  };

  const handleDeleteReview = (id) => setReviews((prev) => prev.filter((r) => r.id !== id));

  return (
    <section className="reviews">
      <h2>Customer Reviews</h2>

      <div className="add-review">
        <textarea
          placeholder="Write your review..."
          value={newReview}
          onChange={(e) => setNewReview(e.target.value)}
        />
        <input
          type="text"
          placeholder="Your name"
          value={newAuthor}
          onChange={(e) => setNewAuthor(e.target.value)}
        />
        <button onClick={handleAddReview}>Add Review</button>
      </div>

      {reviews.map((review) => (
        <div className="review" key={review.id}>
          <p>"{review.text}"</p>
          <span>- {review.author}</span>
          <button className="delete-btn" onClick={() => handleDeleteReview(review.id)}>
            Delete
          </button>
        </div>
      ))}
    </section>
  );
}

export default Reviews;