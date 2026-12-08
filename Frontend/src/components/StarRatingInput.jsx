import { useState } from "react";
import { FaStar } from "react-icons/fa";

// Interactive 5-star input. Clicking a star fills it and every star
// before it; hovering previews the fill before the click is confirmed.
const StarRatingInput = ({ value = 0, onChange, size = 26 }) => {
  const [hovered, setHovered] = useState(0);

  return (
    <div className="d-flex gap-1" style={{ cursor: "pointer" }}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= (hovered || value);

        return (
          <FaStar
            key={star}
            size={size}
            color={filled ? "#f5a623" : "#ddd"}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => onChange(star)}
          />
        );
      })}
    </div>
  );
};

export default StarRatingInput;
