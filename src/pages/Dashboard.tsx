import { useEffect, useState } from "react";
import { Coffee, Package, Users, TrendingUp, ShoppingCart } from "lucide-react";
import { useApi } from "../hooks/useApi";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

type Stats = {
  products: { total: number; available: number };
  rawMaterials: { total: number; lowStock: number };
  employees: { total: number };
  orders: { thisMonth: number; lastMonth: number };
  revenue: { thisMonth: number; lastMonth: number };
  recentOrders: {
    _id: string;
    total: number;
    status: string;
    orderBy: { name: string } | null;
    createdAt: string;
  }[];
  topProducts: { _id: string; totalSold: number }[];
  chart: { labels: string[]; revenue: number[]; orders: number[] };
};

const pct = (now: number, prev: number) => {
  if (prev === 0) return now > 0 ? "+100%" : "0%";
  const diff = ((now - prev) / prev) * 100;
  return `${diff >= 0 ? "+" : ""}${diff.toFixed(0)}%`;
};

const fmt = (n: number) =>
  n >= 1_000_000
    ? `Rp ${(n / 1_000_000).toFixed(1)}jt`
    : `Rp ${n.toLocaleString("id-ID")}`;

const StatCard = ({
  title,
  value,
  icon,
  trend,
  trendUp,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend: string;
  trendUp: boolean;
}) => (
  <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 flex items-start justify-between">
    <div>
      <p className="text-sm font-medium text-stone-500 mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-stone-800">{value}</h3>
      <p
        className={`text-xs mt-2 font-medium flex items-center gap-1 ${trendUp ? "text-emerald-600" : "text-red-500"}`}
      >
        <TrendingUp size={14} className={!trendUp ? "rotate-180" : ""} />
        <span>{trend}</span>
      </p>
    </div>
    <div className="p-3 rounded-lg bg-amber-50 text-amber-600">{icon}</div>
  </div>
);

const chartOptions = (isCurrency = false) => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    title: { display: false },
    tooltip: {
      callbacks: {
        label: (ctx: any) =>
          isCurrency ? fmt(ctx.parsed.y) : `${ctx.parsed.y} order`,
      },
    },
  },
  scales: {
    x: { grid: { display: false }, ticks: { font: { size: 11 } } },
    y: {
      grid: { color: "#f5f5f4" },
      ticks: {
        font: { size: 11 },
        callback: (v: any) => (isCurrency ? `${(v / 1000).toFixed(0)}k` : v),
      },
    },
  },
});

const Dashboard = () => {
  const api = useApi();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/stats")
      .then((json) => setStats(json.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-stone-400 text-sm">
        Memuat statistik...
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex items-center justify-center h-64 text-red-400 text-sm">
        Gagal memuat data statistik.
      </div>
    );
  }

  const orderTrend = pct(stats.orders.thisMonth, stats.orders.lastMonth);
  const revTrend = pct(stats.revenue.thisMonth, stats.revenue.lastMonth);

  const lineData = {
    labels: stats.chart.labels,
    datasets: [
      {
        label: "Pendapatan",
        data: stats.chart.revenue,
        borderColor: "#d97706",
        backgroundColor: "rgba(217,119,6,0.08)",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#d97706",
        pointRadius: 4,
      },
    ],
  };

  const barData = {
    labels: stats.topProducts.map((p) => p._id),
    datasets: [
      {
        label: "Terjual",
        data: stats.topProducts.map((p) => p.totalSold),
        backgroundColor: "rgba(217,119,6,0.75)",
        borderRadius: 6,
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">
          Dashboard Overview
        </h1>
        <p className="text-stone-500 mt-1">
          Selamat datang di sistem manajemen Brew Sys.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Produk Tersedia"
          value={`${stats.products.available} / ${stats.products.total}`}
          icon={<Coffee size={24} />}
          trend="produk aktif"
          trendUp={stats.products.available > 0}
        />
        <StatCard
          title="Bahan Baku"
          value={String(stats.rawMaterials.total)}
          icon={<Package size={24} />}
          trend={`${stats.rawMaterials.lowStock} stok kritis`}
          trendUp={stats.rawMaterials.lowStock === 0}
        />
        <StatCard
          title="Total Pegawai"
          value={String(stats.employees.total)}
          icon={<Users size={24} />}
          trend="terdaftar"
          trendUp={true}
        />
        <StatCard
          title="Order Bulan Ini"
          value={String(stats.orders.thisMonth)}
          icon={<ShoppingCart size={24} />}
          trend={`${orderTrend} dari bulan lalu`}
          trendUp={!orderTrend.startsWith("-")}
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
        <p className="text-sm font-medium text-stone-500 mb-1">
          Pendapatan Bulan Ini
        </p>
        <h2 className="text-3xl font-bold text-stone-800">
          {fmt(stats.revenue.thisMonth)}
        </h2>
        <p
          className={`text-xs mt-1 font-medium flex items-center gap-1 ${!revTrend.startsWith("-") ? "text-emerald-600" : "text-red-500"}`}
        >
          <TrendingUp
            size={14}
            className={revTrend.startsWith("-") ? "rotate-180" : ""}
          />
          {revTrend} vs bulan lalu ({fmt(stats.revenue.lastMonth)})
        </p>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
          <h3 className="text-base font-semibold text-stone-800 mb-4">
            Pendapatan 7 Hari Terakhir
          </h3>
          <div className="h-56">
            <Line data={lineData} options={chartOptions(true) as any} />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
          <h3 className="text-base font-semibold text-stone-800 mb-4">
            Produk Terlaris
          </h3>
          {stats.topProducts.length === 0 ? (
            <p className="text-sm text-stone-400 mt-4">
              Belum ada data penjualan.
            </p>
          ) : (
            <div className="h-56">
              <Bar data={barData} options={chartOptions() as any} />
            </div>
          )}
        </div>
      </div>

      {/* Recent orders */}
      <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
        <h3 className="text-base font-semibold text-stone-800 mb-4">
          Order Terbaru
        </h3>
        {stats.recentOrders.length === 0 ? (
          <p className="text-sm text-stone-400">Belum ada order.</p>
        ) : (
          <div className="space-y-3">
            {stats.recentOrders.map((order) => (
              <div
                key={order._id}
                className="flex items-center justify-between pb-3 border-b border-stone-100 last:border-0 last:pb-0"
              >
                <div>
                  <p className="text-sm font-medium text-stone-800">
                    {order.orderBy?.name ?? "Unknown"}
                  </p>
                  <p className="text-xs text-stone-400 mt-0.5">
                    {new Date(order.createdAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-stone-800">
                    {fmt(order.total)}
                  </p>
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded-full ${order.status === "Done" ? "bg-emerald-100 text-emerald-700" : order.status === "Pending" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"}`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
