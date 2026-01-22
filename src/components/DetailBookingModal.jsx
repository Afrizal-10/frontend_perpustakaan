import {X} from "lucide-react";

export default function DetailBookingModal({booking, onClose}) {
  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-4">
      <div
        className="bg-white w-full max-w-lg rounded-xl shadow-lg
                      max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">Detail Booking</h2>
          <button onClick={onClose}>
            <X className="w-5 h-5 cursor-pointer text-gray-500 hover:text-black" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 text-sm">
          <Item label="Judul Buku" value={booking.book.title} />
          <Item label="Penulis" value={booking.book.author} />
          <Item
            label="Tanggal Mulai"
            value={new Date(booking.startDate).toLocaleDateString("id-ID")}
          />
          <Item label="Durasi" value={booking.duration} />
          <Item label="Catatan" value={booking.note || "-"} />

          <Item label="Status" value={booking.status} badge />
        </div>

        {/* Footer */}
        <div className="p-4 border-t flex justify-end">
          <button
            onClick={onClose}
            className="px-4 cursor-pointer py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

function Item({label, value, badge}) {
  const statusStyle = {
    approved: "bg-green-100 text-green-700",
    disetujui: "bg-green-100 text-green-700",

    rejected: "bg-red-100 text-red-700",
    ditolak: "bg-red-100 text-red-700",

    booking: "bg-yellow-100 text-yellow-700",
    menunggu: "bg-yellow-100 text-yellow-700",
  };

  return (
    <div>
      <p className="text-gray-500 mb-1">{label}</p>

      {badge ? (
        <span
          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize
            ${
              statusStyle[value?.toLowerCase()] || "bg-gray-100 text-gray-600"
            }`}
        >
          {value}
        </span>
      ) : (
        <div className="bg-gray-100 rounded-lg px-4 py-2 font-medium">
          {value}
        </div>
      )}
    </div>
  );
}
