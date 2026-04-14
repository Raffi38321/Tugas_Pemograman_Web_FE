import { useEffect, useState } from "react";
import { Plus, Search, Edit2, Trash2, X } from "lucide-react";
import { useApi } from "../hooks/useApi";
import ConfirmDialog from "../components/ConfirmDialog";
import { useToast } from "../components/Toast";

type Product = {
  _id: string;
  name: string;
  price: number;
  stock: number;
  isAvailable: boolean;
  photo?: string | null;
};

type FormState = {
  name: string;
  price: string;
  stock: string;
  isAvailable: boolean;
  photo: File | null;
};

const emptyForm: FormState = {
  name: "",
  price: "",
  stock: "",
  isAvailable: true,
  photo: null,
};

const DataProduk = () => {
  const api = useApi();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Product | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const { showToast, ToastComponent } = useToast();

  const fetchProducts = async () => {
    try {
      const json = await api.get("/products");
      setProducts(json.data.products);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openCreate = () => {
    setEditTarget(null);
    setForm(emptyForm);
    setError("");
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditTarget(p);
    setForm({
      name: p.name,
      price: String(p.price),
      stock: String(p.stock),
      isAvailable: p.isAvailable,
      photo: null,
    });
    setError("");
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      if (editTarget) {
        await api.put(`/products/${editTarget._id}`, {
          name: form.name,
          price: Number(form.price),
          stock: Number(form.stock),
          isAvailable: form.isAvailable,
        });
      } else {
        const fd = new FormData();
        fd.append("name", form.name);
        fd.append("price", form.price);
        fd.append("stock", form.stock);
        fd.append("isAvailable", String(form.isAvailable));
        if (form.photo) fd.append("photo", form.photo);
        await api.post("/products", fd);
      }
      setModalOpen(false);
      fetchProducts();
      showToast(
        editTarget
          ? "Produk berhasil diperbarui"
          : "Produk berhasil ditambahkan",
      );
    } catch (e: any) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.del(`/products/${deleteTarget}`);
      setProducts((prev) => prev.filter((p) => p._id !== deleteTarget));
      showToast("Produk berhasil dihapus");
    } catch (e: any) {
      showToast(e.message || "Gagal menghapus produk", "error");
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Data Produk</h1>
          <p className="text-stone-500 mt-1">Kelola semua produk menu.</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
        >
          <Plus size={20} />
          <span>Tambah Produk</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
        <div className="p-4 border-b border-stone-200 bg-stone-50/50">
          <div className="relative w-full sm:w-80">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
            />
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
              placeholder="Cari nama produk..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-stone-50 text-stone-500 text-sm border-b border-stone-200">
                <th className="font-medium px-6 py-4">Foto</th>
                <th className="font-medium px-6 py-4">Nama Pr</th>
                <th className="font-medium px-6 py-4">Stok</th>
                <th className="font-medium px-6 py-4">Status</th>
                <th className="font-medium px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-stone-100">
              {loading && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-stone-400"
                  >
                    Memuat data...
                  </td>
                </tr>
              )}
              {!loading &&
                filtered.map((p) => (
                  <tr
                    key={p._id}
                    className="hover:bg-stone-50/50 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      {p.photo ? (
                        <img
                          src={p.photo}
                          alt={p.name}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-stone-100 flex items-center justify-center text-stone-400 text-xs">
                          -
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 font-medium text-stone-800">
                      {p.name}
                    </td>
                    <td className="px-6 py-4 text-stone-600">
                      Rp {p.price.toLocaleString("id-ID")}
                    </td>
                    <td className="px-6 py-4 text-stone-600">{p.stock}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${p.isAvailable ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"}`}
                      >
                        {p.isAvailable ? "Tersedia" : "Habis"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openEdit(p)}
                          className="p-1.5 text-stone-400 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(p._id)}
                          className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                          title="Hapus"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              {!loading && filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-stone-500"
                  >
                    Tidak ada produk ditemukan
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-stone-200 text-sm text-stone-500 bg-stone-50/50">
          Menampilkan {filtered.length} dari {products.length} produk
        </div>
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        message="Data produk ini akan dihapus permanen dan tidak bisa dikembalikan."
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
      {ToastComponent}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-lg font-bold text-stone-800">
                {editTarget ? "Edit Produk" : "Tambah Produk"}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="text-stone-400 hover:text-stone-600"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  Nama Produk
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">
                    Harga (Rp)
                  </label>
                  <input
                    required
                    type="number"
                    min={0}
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">
                    Stok
                  </label>
                  <input
                    required
                    type="number"
                    min={0}
                    value={form.stock}
                    onChange={(e) =>
                      setForm({ ...form, stock: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isAvailable"
                  checked={form.isAvailable}
                  onChange={(e) =>
                    setForm({ ...form, isAvailable: e.target.checked })
                  }
                  className="w-4 h-4 accent-amber-600"
                />
                <label htmlFor="isAvailable" className="text-sm text-stone-700">
                  Tersedia
                </label>
              </div>
              {!editTarget && (
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">
                    Foto Produk
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setForm({ ...form, photo: e.target.files?.[0] ?? null })
                    }
                    className="w-full text-sm text-stone-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-amber-50 file:text-amber-700 hover:file:bg-amber-100"
                  />
                </div>
              )}
              {error && (
                <p className="text-sm text-red-500 bg-red-50 px-3 py-2 rounded-lg">
                  {error}
                </p>
              )}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 py-2 border border-stone-300 rounded-lg text-sm text-stone-600 hover:bg-stone-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-2 bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white font-semibold rounded-lg text-sm transition-colors"
                >
                  {submitting ? "Menyimpan..." : "Simpan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataProduk;
