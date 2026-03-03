import { useState } from "react";
import { Plus, Search, Edit2, Trash2, Filter } from "lucide-react";

type Product = {
  id: string;
  name: string;
  price: number;
  category: "Coffee" | "Non-Coffee" | "Snack";
  status: "Tersedia" | "Habis";
};

const mockProducts: Product[] = [
  {
    id: "P001",
    name: "Espresso",
    price: 15000,
    category: "Coffee",
    status: "Tersedia",
  },
  {
    id: "P002",
    name: "Caramel Macchiato",
    price: 28000,
    category: "Coffee",
    status: "Tersedia",
  },
  {
    id: "P003",
    name: "Matcha Latte",
    price: 25000,
    category: "Non-Coffee",
    status: "Habis",
  },
  {
    id: "P004",
    name: "Croissant Almond",
    price: 22000,
    category: "Snack",
    status: "Tersedia",
  },
  {
    id: "P005",
    name: "V60 Arabica",
    price: 30000,
    category: "Coffee",
    status: "Tersedia",
  },
  {
    id: "P006",
    name: "Red Velvet Cake",
    price: 35000,
    category: "Snack",
    status: "Tersedia",
  },
];

const DataProduk = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = mockProducts.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Data Produk</h1>
          <p className="text-stone-500 mt-1">
            Kelola menu Coffee, Non-Coffee, dan Snack.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm">
          <Plus size={20} />
          <span>Tambah Menu</span>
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
              placeholder="Cari nama menu..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-stone-200 rounded-lg text-stone-600 hover:bg-stone-50 transition-colors w-full sm:w-auto text-sm font-medium">
            <Filter size={18} />
            <span>Filter</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 text-stone-500 text-sm border-b border-stone-200">
                <th className="font-medium px-6 py-4">ID</th>
                <th className="font-medium px-6 py-4">Nama Menu</th>
                <th className="font-medium px-6 py-4">Kategori</th>
                <th className="font-medium px-6 py-4">Harga</th>
                <th className="font-medium px-6 py-4">Status</th>
                <th className="font-medium px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-stone-100">
              {filteredProducts.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-stone-50/50 transition-colors group"
                >
                  <td className="px-6 py-4 text-stone-500">{product.id}</td>
                  <td className="px-6 py-4 font-medium text-stone-800">
                    {product.name}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-stone-100 text-stone-800">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-stone-600">
                    Rp {product.price.toLocaleString("id-ID")}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        product.status === "Tersedia"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      className="p-1.5 text-stone-400 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-colors"
                      title="Edit"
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
              {filteredProducts.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-stone-500"
                  >
                    Tidak ada menu yang ditemukan
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-stone-200 text-sm text-stone-500 flex justify-between items-center bg-stone-50/50">
          <span>Menampilkan {filteredProducts.length} data</span>
        </div>
      </div>
    </div>
  );
};

export default DataProduk;
