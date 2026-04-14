import { useEffect, useState } from "react";
import { Search, Trash2, FileDown } from "lucide-react";
import { useApi } from "../hooks/useApi";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import ConfirmDialog from "../components/ConfirmDialog";
import { useToast } from "../components/Toast";

type OrderItem = {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
};

type Order = {
  _id: string;
  orderBy: { name: string } | null;
  total: number;
  status: "Done" | "Pending" | "Cancelled";
  items: OrderItem[];
  createdAt: string;
};

const statusStyle: Record<string, string> = {
  Done: "bg-emerald-100 text-emerald-700",
  Pending: "bg-amber-100 text-amber-700",
  Cancelled: "bg-red-100 text-red-700",
};

const fmt = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;

const DataOrder = () => {
  const api = useApi();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const { showToast, ToastComponent } = useToast();

  const fetchOrders = async () => {
    try {
      const json = await api.get("/orders");
      setOrders(json.data.orders);
    } catch (e: any) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.del(`/orders/${deleteTarget}`);
      setOrders((prev) => prev.filter((o) => o._id !== deleteTarget));
      showToast("Order berhasil dihapus");
    } catch (e: any) {
      showToast(e.message || "Gagal menghapus order", "error");
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  const filtered = orders.filter(
    (o) =>
      (o.orderBy?.name ?? "").toLowerCase().includes(search.toLowerCase()) ||
      o.status.toLowerCase().includes(search.toLowerCase()),
  );

  const exportPDF = () => {
    const doc = new jsPDF();
    const now = new Date();

    // Header
    doc.setFontSize(18);
    doc.setTextColor(40, 40, 40);
    doc.text("BREW SYS", 14, 18);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text("Laporan Data Penjualan", 14, 26);
    doc.text(
      `Dicetak: ${now.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })}`,
      14,
      33,
    );

    // Summary
    const doneOrders = filtered.filter((o) => o.status === "Done");
    const totalRevenue = doneOrders.reduce((s, o) => s + o.total, 0);
    doc.setFontSize(10);
    doc.setTextColor(40);
    doc.text(
      `Total Order: ${filtered.length}  |  Order Selesai: ${doneOrders.length}  |  Total Pendapatan: Rp ${totalRevenue.toLocaleString("id-ID")}`,
      14,
      42,
    );

    // Table
    autoTable(doc, {
      startY: 48,
      head: [["No", "Kasir", "Waktu", "Item", "Total", "Status"]],
      body: filtered.map((o, i) => [
        i + 1,
        o.orderBy?.name ?? "—",
        new Date(o.createdAt).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        o.items.map((it) => `${it.productName} ×${it.quantity}`).join(", "),
        `Rp ${o.total.toLocaleString("id-ID")}`,
        o.status,
      ]),
      headStyles: {
        fillColor: [180, 83, 9],
        textColor: 255,
        fontStyle: "bold",
      },
      alternateRowStyles: { fillColor: [250, 248, 245] },
      columnStyles: {
        0: { cellWidth: 10 },
        3: { cellWidth: 60, fontSize: 8 },
        4: { halign: "right" },
        5: { halign: "center" },
      },
      styles: { fontSize: 9, cellPadding: 3 },
    });

    doc.save(`laporan-penjualan-${now.toISOString().slice(0, 10)}.pdf`);
  };

  return (
    <div className="space-y-6">
      <ConfirmDialog
        open={!!deleteTarget}
        message="Order ini akan dihapus permanen dan tidak bisa dikembalikan."
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
      {ToastComponent}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Data Order</h1>
          <p className="text-stone-500 mt-1">Semua transaksi yang masuk.</p>
        </div>
        <button
          onClick={exportPDF}
          disabled={filtered.length === 0}
          className="flex items-center gap-2 bg-stone-800 hover:bg-stone-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm text-sm"
        >
          <FileDown size={18} />
          <span>Export PDF</span>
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
              placeholder="Cari kasir atau status..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-stone-50 text-stone-500 text-sm border-b border-stone-200">
                <th className="font-medium px-6 py-4">Kasir</th>
                <th className="font-medium px-6 py-4">Waktu</th>
                <th className="font-medium px-6 py-4">Total</th>
                <th className="font-medium px-6 py-4">Status</th>
                <th className="font-medium px-6 py-4">Item</th>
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
                filtered.map((order) => (
                  <>
                    <tr
                      key={order._id}
                      className="hover:bg-stone-50/50 transition-colors group cursor-pointer"
                      onClick={() =>
                        setExpanded(expanded === order._id ? null : order._id)
                      }
                    >
                      <td className="px-6 py-4 font-medium text-stone-800">
                        {order.orderBy?.name ?? "—"}
                      </td>
                      <td className="px-6 py-4 text-stone-500">
                        {new Date(order.createdAt).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                      <td className="px-6 py-4 font-semibold text-stone-800">
                        {fmt(order.total)}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyle[order.status]}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-stone-500">
                        {order.items.length} item
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeleteTarget(order._id);
                            }}
                            className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                            title="Hapus"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                    {expanded === order._id && (
                      <tr
                        key={`${order._id}-detail`}
                        className="bg-amber-50/40"
                      >
                        <td colSpan={6} className="px-8 py-4">
                          <p className="text-xs font-semibold text-stone-500 mb-2 uppercase tracking-wide">
                            Detail Item
                          </p>
                          <div className="space-y-1">
                            {order.items.map((item, i) => (
                              <div
                                key={i}
                                className="flex justify-between text-sm text-stone-700"
                              >
                                <span>
                                  {item.productName} × {item.quantity}
                                </span>
                                <span className="font-medium">
                                  {fmt(item.price * item.quantity)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              {!loading && filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-stone-500"
                  >
                    Tidak ada order ditemukan
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-stone-200 text-sm text-stone-500 bg-stone-50/50">
          Menampilkan {filtered.length} dari {orders.length} order
        </div>
      </div>
    </div>
  );
};

export default DataOrder;
