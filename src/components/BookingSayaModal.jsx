import React, {useEffect, useState} from "react";
import axios from "axios";
import {X, Eye} from "lucide-react";
import DetailBookingModal from "./DetailBookingModal";

export default function BookingSayaModal({isOpen, onClose}) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!isOpen) return;

    const fetchBookings = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/booking/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setBookings(res.data);
      } catch (err) {
        console.error("Gagal ambil booking", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [isOpen, token]);

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
        <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden">
          {/* HEADER */}
          <div className="flex justify-between items-center px-6 py-4 border-b">
            <h2 className="text-xl font-bold text-gray-800">Booking Saya</h2>
            <button onClick={onClose}>
              <X className="text-gray-500 cursor-pointer hover:text-red-500" />
            </button>
          </div>

          {/* CONTENT */}
          {loading ? (
            <p className="py-10 text-center text-gray-500">Loading...</p>
          ) : bookings.length === 0 ? (
            <p className="py-10 text-center text-gray-500">Belum ada booking</p>
          ) : (
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {bookings.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border"
                >
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {item.book.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {new Date(item.startDate).toLocaleDateString()} •{" "}
                      {item.duration}
                    </p>
                    <span
                      className={`inline-block mt-1 text-xs font-semibold px-3 py-1 rounded-full ${
                        item.status === "approved"
                          ? "bg-green-100 text-green-700"
                          : item.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <button
                    onClick={() => setSelectedBooking(item)}
                    className="flex items-center cursor-pointer gap-2 px-4 py-2 bg-gray-800 text-white rounded-xl hover:bg-gray-700"
                  >
                    <Eye size={16} />
                    Detail
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* DETAIL MODAL */}
      <DetailBookingModal
        isOpen={!!selectedBooking}
        booking={selectedBooking}
        onClose={() => setSelectedBooking(null)}
      />
    </>
  );
}
