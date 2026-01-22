import React, {useEffect, useState} from "react";
import axios from "axios";
import {Link} from "react-router-dom";
import {MdVisibility, MdEdit, MdDelete} from "react-icons/md";

function KelolaUser() {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/users", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUsers(res.data);
      } catch (error) {
        console.error("Gagal mengambil user:", error);
      }
    };

    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus buku ini?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/users/${id}`, {
        headers: {Authorization: `Bearer ${token}`},
      });

      // Update list setelah delete
      setUsers(users.filter((b) => b._id !== id));
    } catch (error) {
      console.log("Gagal menghapus User:", error);
      alert("Gagal menghapus User!");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-xl font-bold mb-4">Daftar User</h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-3 text-left">Nama</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">No.Tlp</th>
            <th className="p-3 text-left">Npm</th>
            <th className="p-3 text-left">Role</th>
            <th className="p-3 text-left">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="border-b">
              <td className="p-3">{user.name}</td>
              <td className="p-3">{user.email}</td>
              <td className="p-3">{user.phone}</td>
              <td className="p-">{user.npm}</td>
              <td className="p-3">{user.role}</td>
              <td className="p-3 flex gap-3">
                <Link
                  to={`/admin/detail-users/${user._id}`}
                  className="bg-gray-700 flex items-center gap-1 text-white px-3 py-1 rounded-lg hover:bg-gray-500 transition font-semibold"
                >
                  <MdVisibility size={18} />
                  View
                </Link>

                <Link
                  to={`/admin/edit-users/${user._id}`}
                  className="bg-yellow-400 flex items-center gap-1 text-black px-3 py-1 rounded-lg hover:bg-yellow-500 transition font-semibold"
                >
                  <MdEdit size={18} />
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(user._id)}
                  className="bg-red-600 flex items-center gap-1 text-white px-3 py-1 rounded-lg hover:bg-red-700 transition font-semibold"
                >
                  <MdDelete size={18} />
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {users.length === 0 && (
            <tr>
              <td className="p-4 text-center text-gray-500" colSpan={3}>
                Tidak ada user ditemukan
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default KelolaUser;
