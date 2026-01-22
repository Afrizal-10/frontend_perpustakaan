import React from "react";
import {FaStar} from "react-icons/fa";

export default function RatingStars({value = 0}) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          size={16}
          className={star <= value ? "text-yellow-400" : "text-gray-300"}
        />
      ))}
    </div>
  );
}
