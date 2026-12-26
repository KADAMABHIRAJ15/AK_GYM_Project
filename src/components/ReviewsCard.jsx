import { Star, Quote, UserRound } from "lucide-react";

function ReviewCard({ name, category, message, rating }) {
  return (
    <div className="review-card">

      <Quote className="quote-icon" size={35} />

      <div className="review-stars">
        {[...Array(rating)].map((_, index) => (
          <Star key={index} fill="currentColor" size={18} />
        ))}
      </div>

      <p className="review-message">
        "{message}"
      </p>

      <div className="review-user">

        <div className="review-avatar">
          <UserRound size={25} />
        </div>

        <div>
          <h4>{name}</h4>
          <span>{category}</span>
        </div>

      </div>
    </div>
  );
}

export default ReviewCard;