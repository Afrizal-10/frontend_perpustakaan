import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// AUTH
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// ADMIN
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import KelolaBook from "./pages/admin/KelolaBook";
import KelolaUser from "./pages/admin/KelolaUser";
import AddBook from "./pages/admin/AddBook";
import EditBook from "./pages/admin/EditBook";
import EditUser from "./pages/admin/EditUser";
import DetailUser from "./pages/admin/DetailUser";
import DetailBook from "./pages/admin/DetailBook";
import BookingRequest from "./pages/admin/BookingRequest";

// USER
import UserLayout from "./layouts/UserLayout";
import Home from "./pages/user/Home";
import KatalogBook from "./pages/user/KatalogBook";
import Layanan from "./pages/user/Layanan";
import Contact from "./pages/user/Contact";
import ProfileModal from "./components/ProfileModal";
import RiwayatPeminjaman from "./pages/admin/RiwayatPeminjaman";
import BorrowList from "./pages/admin/BorrowList";
import Pesan from "./pages/admin/Pesan";

// PrivateRoute component
const PrivateRoute = ({children, role}) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  if (!token) return <Navigate to="/login" />;

  if (role && userRole !== role) {
    return (
      <Navigate to={userRole === "admin" ? "/admin/dashboard" : "/home"} />
    );
  }

  return children;
};

// RedirectRoute untuk login/register
const RedirectRoute = ({children}) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (token) {
    if (role === "admin") return <Navigate to="/admin/dashboard" />;
    if (role === "user") return <Navigate to="/home" />;
  }

  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* LOGIN & REGISTER */}
        <Route
          path="/login"
          element={
            <RedirectRoute>
              <Login />
            </RedirectRoute>
          }
        />
        <Route
          path="/register"
          element={
            <RedirectRoute>
              <Register />
            </RedirectRoute>
          }
        />

        {/* ROUTE ADMIN */}
        <Route
          path="/admin"
          element={
            <PrivateRoute role="admin">
              <AdminLayout />
            </PrivateRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="kelola-books" element={<KelolaBook />} />
          <Route path="kelola-users" element={<KelolaUser />} />
          <Route path="riwayat-peminjaman" element={<RiwayatPeminjaman />} />
          <Route path="pesan" element={<Pesan />} />
          <Route path="borrow-list" element={<BorrowList />} />
          <Route path="add-book" element={<AddBook />} />
          <Route path="edit-book/:id" element={<EditBook />} />
          <Route path="edit-users/:id" element={<EditUser />} />
          <Route path="detail-users/:id" element={<DetailUser />} />
          <Route path="detail-book/:id" element={<DetailBook />} />
          <Route path="booking-masuk" element={<BookingRequest />} />
        </Route>

        {/* ROUTE USER */}
        <Route
          element={
            <PrivateRoute role="user">
              <UserLayout />
            </PrivateRoute>
          }
        >
          <Route path="/home" element={<Home />} />
          <Route path="/katalog-book" element={<KatalogBook />} />
          <Route path="/detail-book/:id" element={<DetailBook />} />
          <Route path="/profile/me" element={<ProfileModal />} />
          <Route path="/layanan" element={<Layanan />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* DEFAULT */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
