import { useState } from "react";
import { Plus, Search, Edit2, Trash2 } from "lucide-react";

const mockStaff = [
  {
    id: "S001",
    name: "Budi Santoso",
    role: "Kasir",
    phone: "081234567890",
    status: "Aktif",
  },
  {
    id: "S002",
    name: "Siti Aminah",
    role: "Barista",
    phone: "081298765432",
    status: "Aktif",
  },
  {
    id: "S003",
    name: "Ahmad Dahlan",
    role: "Admin",
    phone: "085612341234",
    status: "Aktif",
  },
  {
    id: "S004",
    name: "Nisa Sabyan",
    role: "Barista",
    phone: "081345674567",
    status: "Non-Aktif",
  },
];

const DataPegawai = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = mockStaff.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Data Pegawai</h1>
          <p className="text-stone-500 mt-1">
            Daftar staf: Kasir, Barista, Admin.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm">
          <Plus size={20} />
          <span>Tambah Pegawai</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
        <div className="p-4 border-b border-stone-200 flex flex-col sm:flex-row gap-4 justify-between items-center bg-stone-50/50">
          <div className="relative w-full sm:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-stone-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-colors"
              placeholder="Cari pegawai..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 text-stone-500 text-sm border-b border-stone-200">
                <th className="font-medium px-6 py-4">ID</th>
                <th className="font-medium px-6 py-4">Nama Pegawai</th>
                <th className="font-medium px-6 py-4">Posisi / Role</th>
                <th className="font-medium px-6 py-4">No. HP</th>
                <th className="font-medium px-6 py-4">Status</th>
                <th className="font-medium px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-stone-100">
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-stone-50/50 transition-colors group"
                >
                  <td className="px-6 py-4 text-stone-500">{item.id}</td>
                  <td className="px-6 py-4 font-medium text-stone-800">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 font-bold text-xs">
                        {item.name.charAt(0)}
                      </div>
                      {item.name}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-stone-600 font-medium">
                      {item.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-stone-600">{item.phone}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        item.status === "Aktif"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-stone-200 text-stone-600"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      className="p-1.5 text-stone-400 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-colors"
                      title="Edit Data"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                      title="Non-aktifkan"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DataPegawai;
