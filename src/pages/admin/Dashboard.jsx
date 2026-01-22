import React, {useEffect, useState} from "react";
import axios from "axios";
import {FaBook, FaUser, FaBookReader} from "react-icons/fa";

export default function Dashboard() {
  const [dashboardStats, setDashboardStats] = useState({
    totalUsers: 0,
    totalBooks: 0,
    activeBorrowsCount: 0,
    lowStockBooksCount: 0,
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:5000/api/users/count", {
        headers: {Authorization: `Bearer ${token}`},
      })
      .then((res) => setDashboardStats(res.data.total))
      .catch((err) => console.log("Error:", err));
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:5000/api/books/count", {
        headers: {Authorization: `Bearer ${token}`},
      })
      .then((res) => setDashboardStats(res.data.total))
      .catch((err) => console.log("Error:", err));
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:5000/api/dashboard/stats", {
        headers: {Authorization: `Bearer ${token}`},
      })
      .then((res) => setDashboardStats(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <h1 className="text-4xl font-bold mb-10 tracking-tight">
        Dashboard Admin
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all">
          <h3 className="text-xl font-semibold">
            <FaBook size={30} />
            Total Buku
          </h3>
          <p className="text-5xl font-bold mt-4">{dashboardStats.totalBooks}</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all">
          <h3 className="text-xl font-semibold">
            <FaUser size={30} />
            Total User
          </h3>
          <p className="text-5xl font-bold mt-4">{dashboardStats.totalUsers}</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all">
          <h3 className="text-xl font-semibold">
            <FaBookReader size={30} />
            Sedang Dipinjam
          </h3>
          <p className="text-5xl font-bold mt-4">
            {dashboardStats.activeBorrowsCount}
          </p>
        </div>
      </div>
    </>
  );
}
