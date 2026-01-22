import React, {useEffect, useState} from "react";
import axios from "axios";
import {X} from "lucide-react";

export default function ProfileModal({isOpen, onClose}) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!isOpen) return;

    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/users/me", {
          headers: {Authorization: `Bearer ${token}`},
        });
        setUser(res.data);
      } catch (error) {
        console.error("Gagal ambil profile", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [isOpen, token]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden animate-scaleIn">
        <div className="sticky top-0 z-10 flex justify-between items-center px-6 py-4 bg-white border-b">
          <h2 className="text-xl font-bold text-gray-800">Profile Saya</h2>
          <button onClick={onClose}>
            <X className="text-gray-500 hover:text-red-500" />
          </button>
        </div>

        {loading ? (
          <p className="py-10 text-center text-gray-500">Loading...</p>
        ) : (
          <div className="p-6 max-h-[70vh] overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ProfileItem label="Nama" value={user?.name} />
              <ProfileItem label="NPM" value={user?.npm} />
              <ProfileItem label="Fakultas" value={user?.fakultas} />
              <ProfileItem label="Program Studi" value={user?.prodi} />
              <ProfileItem label="No. HP" value={user?.phone} />
              <ProfileItem label="Email" value={user?.email} />
            </div>

            {/* FOOTER BUTTON */}
            <div className="pt-6 flex justify-end">
              <button
                onClick={onClose}
                className="px-6 py-2 rounded-xl bg-gray-800 text-white font-semibold hover:bg-gray-700 transition"
              >
                Kembali
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ProfileItem({label, value}) {
  return (
    <div>
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <div className="px-4 py-3 bg-gray-100 rounded-xl text-gray-800 font-medium">
        {value || "-"}
      </div>
    </div>
  );
}
