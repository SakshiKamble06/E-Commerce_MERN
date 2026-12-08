import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const StarRating = ({ rating = 0, count, size = 14 }) => {
  // When this is a product-level rating (count is passed) and the
  // product has no reviews yet, show a full 5-star display instead of
  // empty stars. Once real reviews come in (count > 0), show the
  // actual average. Individual review rows (count not passed) always
  // show their own real rating.
  const hasReviews = typeof count !== "number" || count > 0;
  const displayRating = hasReviews ? rating : 5;

  const full = Math.floor(displayRating);
  const half = displayRating - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);

  return (
    <div className="d-flex align-items-center gap-1">
      <div className="d-flex text-accent" style={{ fontSize: size }}>
        {Array.from({ length: full }).map((_, i) => (
          <FaStar key={`f${i}`} />
        ))}
        {half && <FaStarHalfAlt />}
        {Array.from({ length: empty }).map((_, i) => (
          <FaRegStar key={`e${i}`} />
        ))}
      </div>
      {typeof count === "number" && (
        <span className="text-link hover-underline" style={{ cursor: "pointer", fontSize: "12px" }}>
          {count}
        </span>
      )}
    </div>
  );
};

export default StarRating;
