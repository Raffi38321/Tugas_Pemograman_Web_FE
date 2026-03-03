import { useState } from "react";
import { Plus, Search, Edit2, Trash2 } from "lucide-react";

type Material = {
  id: string;
  name: string;
  stock: number;
  unit: string;
  supplier: string;
};

const mockMaterials: Material[] = [
  {
    id: "M001",
    name: "Biji Kopi Arabica",
    stock: 15,
    unit: "kg",
    supplier: "PT Biji Nusantara",
  },
  {
    id: "M002",
    name: "Susu Full Cream",
    stock: 40,
    unit: "liter",
    supplier: "Distributor Susu Sejahtera",
  },
  {
    id: "M003",
    name: "Gula Aren Cair",
    stock: 8,
    unit: "liter",
    supplier: "CV Manis Alami",
  },
  {
    id: "M004",
    name: "Cup Plastik 16oz",
    stock: 500,
    unit: "pcs",
    supplier: "PT Plastik Jaya",
  },
  {
    id: "M005",
    name: "Teh Matcha Powder",
    stock: 2,
    unit: "kg",
    supplier: "Importir Teh Hijau",
  },
];

const DataBahanBaku = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = mockMaterials.filter((m) =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Data Bahan Baku</h1>
          <p className="text-stone-500 mt-1">
            Manajemen stok kopi, susu, gula, dan aset pengeluaran.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm">
          <Plus size={20} />
          <span>Tambah Stok Baru</span>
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
              placeholder="Cari bahan baku..."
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
                <th className="font-medium px-6 py-4">Bahan Baku</th>
                <th className="font-medium px-6 py-4">Sisa Stok</th>
                <th className="font-medium px-6 py-4">Supplier</th>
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
                    {item.name}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border font-medium ${
                        item.stock < 10
                          ? "border-red-200 bg-red-50 text-red-700"
                          : "border-emerald-200 bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      {item.stock} {item.unit}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-stone-600">{item.supplier}</td>
                  <td className="px-6 py-4 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      className="p-1.5 text-stone-400 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-colors"
                      title="Update Stok"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                      title="Hapus"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-12 text-center text-stone-500"
                  >
                    Tidak ada bahan baku yang ditemukan
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DataBahanBaku;
