import { Coffee, Package, Users, TrendingUp } from "lucide-react";

const StatCard = ({ title, value, icon, trend, trendUp }: any) => (
  <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 flex items-start justify-between">
    <div>
      <p className="text-sm font-medium text-stone-500 mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-stone-800">{value}</h3>
      <p
        className={`text-xs mt-2 font-medium flex items-center gap-1 ${trendUp ? "text-emerald-600" : "text-red-600"}`}
      >
        <TrendingUp size={14} className={!trendUp ? "rotate-180" : ""} />
        <span>{trend} dari bulan lalu</span>
      </p>
    </div>
    <div className={`p-3 rounded-lg bg-orange-50 text-amber-600`}>{icon}</div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">
            Dashboard Overview
          </h1>
          <p className="text-stone-500 mt-1 mt-1">
            Selamat datang di sistem manajemen Master Data Brew Sys.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Menu Aktif"
          value="48"
          icon={<Coffee size={24} />}
          trend="12%"
          trendUp={true}
        />
        <StatCard
          title="Item Bahan Baku"
          value="124"
          icon={<Package size={24} />}
          trend="4%"
          trendUp={true}
        />
        <StatCard
          title="Total PegawaiAktif"
          value="18"
          icon={<Users size={24} />}
          trend="0%"
          trendUp={true}
        />
        <StatCard
          title="Stok Kritis"
          value="5"
          icon={<Package size={24} />}
          trend="2 item"
          trendUp={false}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
          <h3 className="text-lg font-semibold text-stone-800 mb-4">
            Aktivitas Terbaru
          </h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="flex items-start gap-4 pb-4 border-b border-stone-100 last:border-0 last:pb-0"
              >
                <div className="w-2 h-2 mt-2 rounded-full bg-amber-500 shrinks-0"></div>
                <div>
                  <p className="text-sm font-medium text-stone-800">
                    Admin memperbarui data stok Biji Kopi Arabica
                  </p>
                  <p className="text-xs text-stone-500 mt-1">
                    {i * 15} menit yang lalu
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
          <h3 className="text-lg font-semibold text-stone-800 mb-4">
            Menu Terpopuler
          </h3>
          <div className="space-y-4">
            {["Caramel Macchiato", "Espresso", "Matcha Latte", "Croissant"].map(
              (item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between pb-3 border-b border-stone-100 last:border-0 last:pb-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-stone-100 flex items-center justify-center text-stone-500">
                      <Coffee size={18} />
                    </div>
                    <span className="text-sm font-medium text-stone-800">
                      {item}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-amber-600">
                    {(5 - i) * 24} terjual
                  </span>
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
