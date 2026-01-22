import React, {useEffect, useState} from "react";
import axios from "axios";
import {Clock, CheckCircle2, XOctagon, Trash2} from "lucide-react";

export default function BookingRequest() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  /* ================= FETCH ================= */
  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/booking", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setBookings(res.data);
    } catch (error) {
      console.error("Gagal mengambil data booking", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  /* ================= ACTIONS ================= */
  const approveBooking = async (id) => {
    if (!confirm("Setujui booking ini?")) return;

    try {
      await axios.put(
        `http://localhost:5000/api/booking/${id}/approve`,
        {},
        {headers: {Authorization: `Bearer ${token}`}}
      );
      fetchBookings();
    } catch {
      alert("Gagal menyetujui booking");
    }
  };

  const rejectBooking = async (id) => {
    if (!confirm("Tolak booking ini?")) return;

    try {
      await axios.put(
        `http://localhost:5000/api/booking/${id}/reject`,
        {},
        {headers: {Authorization: `Bearer ${token}`}}
      );
      fetchBookings();
    } catch {
      alert("Gagal menolak booking");
    }
  };

  const deleteBooking = async (id) => {
    if (!confirm("Hapus booking ini secara permanen?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/booking/${id}`, {
        headers: {Authorization: `Bearer ${token}`},
      });
      fetchBookings();
    } catch {
      alert("Gagal menghapus booking");
    }
  };

  /* ================= STATUS BADGE ================= */
  const statusBadge = (status) => {
    const map = {
      pending: {
        label: "PENDING",
        className: "bg-yellow-100 text-yellow-700",
        icon: <Clock size={14} />,
      },
      approved: {
        label: "APPROVED",
        className: "bg-green-100 text-green-700",
        icon: <CheckCircle2 size={14} />,
      },
      rejected: {
        label: "REJECTED",
        className: "bg-red-100 text-red-700",
        icon: <XOctagon size={14} />,
      },
    };

    const s = map[status] || {
      label: status?.toUpperCase() || "UNKNOWN",
      className: "bg-gray-100 text-gray-600",
      icon: <Clock size={14} />,
    };

    return (
      <span
        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${s.className}`}
      >
        {s.icon}
        {s.label}
      </span>
    );
  };

  /* ================= RENDER ================= */
  if (loading) {
    return <p className="text-gray-500">Loading booking...</p>;
  }

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold mb-6">Booking Masuk</h2>

      {bookings.length === 0 ? (
        <p className="text-gray-500">Tidak ada data booking</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3">User</th>
                <th className="p-3">Buku</th>
                <th className="p-3">Tgl Pinjam</th>
                <th className="p-3">Durasi</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-center">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((b) => (
                <tr key={b._id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{b.user?.name}</td>
                  <td className="p-3">{b.book?.title}</td>
                  <td className="p-3">
                    {new Date(b.startDate).toLocaleDateString()}
                  </td>
                  <td className="p-3">{b.duration}</td>
                  <td className="p-3">{statusBadge(b.status)}</td>

                  <td className="p-3">
                    <div className="flex justify-center">
                      {b.status === "pending" ? (
                        <select
                          className="border rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring"
                          defaultValue=""
                          onChange={(e) => {
                            if (e.target.value === "approved")
                              approveBooking(b._id);
                            if (e.target.value === "rejected")
                              rejectBooking(b._id);
                          }}
                        >
                          <option value="" disabled>
                            Pilih Aksi
                          </option>
                          <option value="approved">Setujui</option>
                          <option value="rejected">Tolak</option>
                        </select>
                      ) : (
                        <button
                          onClick={() => deleteBooking(b._id)}
                          className="text-gray-600 hover:text-red-600"
                          title="Hapus"
                        >
                          <Trash2 size={22} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
