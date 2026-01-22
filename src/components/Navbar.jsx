import React, {useState, useRef, useEffect} from "react";
import {Link, useNavigate} from "react-router-dom";
import {
  Home,
  Book,
  Contact,
  Menu,
  X,
  Wrench,
  Settings,
  User,
  ClipboardList,
  LogOut,
} from "lucide-react";

import ProfileModal from "../components/ProfileModal";
import BookingSayaModal from "../components/BookingSayaModal";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [openBooking, setOpenBooking] = useState(false);

  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItems = [
    {name: "Home", icon: <Home size={18} />, path: "/home"},
    {name: "Buku", icon: <Book size={18} />, path: "/katalog-book"},
    {name: "Layanan", icon: <Wrench size={18} />, path: "/layanan"},
    {name: "Contact", icon: <Contact size={18} />, path: "/contact"},
  ];

  return (
    <>
      {/* NAVBAR */}
      <nav className="w-full fixed top-4 z-40 flex justify-center">
        <div className="w-[75%] bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200 px-8 md:px-14 py-2">
          <div className="flex justify-between items-center h-14 relative">
            <h1 className="text-xl font-bold text-gray-900">
              Perpustakaan Digital
            </h1>

            {/* MENU DESKTOP */}
            <div className="hidden md:flex gap-4 absolute left-1/2 -translate-x-1/2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium
                             text-gray-700 hover:bg-blue-50 rounded-lg transition"
                >
                  {item.icon}
                  {item.name}
                </Link>
              ))}
            </div>

            {/* SETTINGS */}
            <div
              className="hidden md:flex items-center gap-4 relative"
              ref={dropdownRef}
            >
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-700"
              >
                <Settings size={22} />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 top-12 w-52 bg-white rounded-xl shadow-lg border overflow-hidden">
                  <button
                    onClick={() => {
                      setOpenProfile(true);
                      setIsDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50"
                  >
                    <User size={18} />
                    Profile
                  </button>

                  <button
                    onClick={() => {
                      setOpenBooking(true);
                      setIsDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50"
                  >
                    <ClipboardList size={18} />
                    Booking Saya
                  </button>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* MOBILE */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>
      <ProfileModal
        isOpen={openProfile}
        onClose={() => setOpenProfile(false)}
      />
      <BookingSayaModal
        isOpen={openBooking}
        onClose={() => setOpenBooking(false)}
      />
    </>
  );
}
