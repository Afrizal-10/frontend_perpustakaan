import React, {useEffect, useState} from "react";
import axios from "axios";
import RatingStars from "./RatingStars";

function timeAgo(date) {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);

  if (seconds < 60) return "Baru saja";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} menit lalu`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;

  const days = Math.floor(hours / 24);
  return `${days} hari lalu`;
}

export default function BookRating({bookId}) {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!bookId) return;

    const fetchRatings = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/ratings/book/${bookId}`
        );
        setRatings(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchRatings();
  }, [bookId]);

  if (loading) {
    return <p className="text-gray-500">Loading rating...</p>;
  }

  if (ratings.length === 0) {
    return (
      <p className="text-gray-500 italic mt-4">
        Belum ada ulasan untuk buku ini
      </p>
    );
  }

  return (
    <div className="mt-8 space-y-4">
      <h4 className="font-semibold text-lg">Ulasan Pembaca</h4>

      {ratings.map((rating) => {
        const name = rating.user?.name || "User";
        const initial = name.charAt(0).toUpperCase();

        return (
          <div
            key={rating._id}
            className="bg-white border rounded-2xl p-4 shadow-sm hover:shadow-md transition"
          >
            {/* HEADER */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                {/* AVATAR */}
                <div
                  className="w-10 h-10 rounded-full bg-gray-800 text-white
                                flex items-center justify-center font-bold"
                >
                  {initial}
                </div>

                <div>
                  <p className="font-semibold leading-tight">{name}</p>
                  <p className="text-xs text-gray-500">
                    {timeAgo(rating.createdAt)}
                  </p>
                </div>
              </div>

              <RatingStars value={rating.star} />
            </div>

            {/* COMMENT */}
            {rating.comment && (
              <p className="text-gray-700 text-sm mt-3 leading-relaxed">
                {rating.comment}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
