import {Link, Outlet, useNavigate} from "react-router-dom";
import {
  FiHome,
  FiBook,
  FiUser,
  FiClock,
  FiLogOut,
  FiInbox,
  FiBookOpen,
} from "react-icons/fi";

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // hapus token (sesuaikan key jika beda)
    localStorage.removeItem("token");

    // optional: hapus data user lain
    localStorage.removeItem("user");

    // arahkan ke login
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-gray-100 text-gray-800">
      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-2xl p-6 flex flex-col gap-10 border-r">
        <h2 className="text-2xl font-bold tracking-wide">Admin Panel</h2>

        <nav className="flex flex-col gap-4 text-lg font-medium">
          <Link
            to="/admin/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-200 transition-all"
          >
            <FiHome /> Dashboard
          </Link>

          <Link
            to="/admin/kelola-books"
            className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-200 transition-all"
          >
            <FiBook /> Kelola Buku
          </Link>

          <Link
            to="/admin/kelola-users"
            className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-200 transition-all"
          >
            <FiUser /> Kelola User
          </Link>

          <Link
            to="/admin/booking-masuk"
            className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-200 transition-all"
          >
            <FiInbox /> Booking Masuk
          </Link>
          <Link
            to="/admin/borrow-list"
            className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-200 transition-all"
          >
            <FiBookOpen /> Peminjaman Buku
          </Link>
          <Link
            to="/admin/riwayat-peminjaman"
            className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-200 transition-all text-left"
          >
            <FiClock /> Riwayat Peminjaman
          </Link>
          <Link
            to="/admin/pesan"
            className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-200 transition-all text-left"
          >
            <FiInbox /> Pesan Masuk
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-red-100 text-red-600 transition-all"
          >
            <FiLogOut /> Logout
          </button>
        </nav>
      </aside>

      {/* HALAMAN */}
      <main className="flex-1 p-10">
        <Outlet />
      </main>
    </div>
  );
}
