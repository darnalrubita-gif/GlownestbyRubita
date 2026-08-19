const reviews = [
  {
    name: "Sarah",
    rating: "★★★★★",
    comment: "Beautiful nails and amazing service!"
  },
  {
    name: "Aarushi",
    rating: "★★★★★",
    comment: "I loved the nail design. Highly recommended!"
  },
  {
    name: "Sita",
    rating: "★★★★☆",
    comment: "Friendly service and beautiful results."
  }
];

function Reviews() {
  return (
    <div className="page">

      <h1>Customer Reviews</h1>

      <div className="reviews-grid">

        {reviews.map((review, index) => (

          <div className="review-card" key={index}>

            <h2>{review.name}</h2>

            <div className="stars">
              {review.rating}
            </div>

            <p>
              "{review.comment}"
            </p>

          </div>

        ))}

      </div>

      <div className="review-form">

        <h2>Leave a Review</h2>

        <input
          type="text"
          placeholder="Your Name"
        />

        <textarea
          placeholder="Write your review"
        ></textarea>

        <button>
          Submit Review
        </button>

      </div>

    </div>
  );
}

export default Reviews;