import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const StarRating = ({ rating = 0, count, size = 14 }) => {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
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
