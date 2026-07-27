import { FaStar } from "react-icons/fa";

const Rating = ({ rating }) => {
  return (
    <div>
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          className="me-1"
          color={star <= rating ? "orange" : "#ddd"}
        />
      ))}
    </div>
  );
};

export default Rating;
