import { ShieldAlert, CheckCircle2, XCircle } from "lucide-react";

const roles = [
  {
    name: "Administrator",
    description: "Memiliki akses penuh ke semua fitur dan pengaturan sistem.",
    permissions: [
      { name: "Akses Dashboard Analitik", allowed: true },
      { name: "Kelola Produk & Harga", allowed: true },
      { name: "Kelola Stok Bahan Baku", allowed: true },
      { name: "Manajemen Data Pegawai", allowed: true },
      { name: "Kelola Hak Akses", allowed: true },
      { name: "Input Transaksi Kasir", allowed: true },
    ],
  },
  {
    name: "Owner",
    description: "Akses memantau laporan dan keseluruhan data operasional.",
    permissions: [
      { name: "Akses Dashboard Analitik", allowed: true },
      { name: "Kelola Produk & Harga", allowed: false },
      { name: "Kelola Stok Bahan Baku", allowed: false },
      { name: "Manajemen Data Pegawai", allowed: false },
      { name: "Kelola Hak Akses", allowed: false },
      { name: "Input Transaksi Kasir", allowed: false },
    ],
  },
  {
    name: "Kasir & Barista",
    description:
      "Fokus pada operasional harian, transaksi, dan order pembuatan menu.",
    permissions: [
      { name: "Akses Dashboard Analitik", allowed: false },
      { name: "Kelola Produk & Harga", allowed: false },
      { name: "Kelola Stok Bahan Baku", allowed: false },
      { name: "Manajemen Data Pegawai", allowed: false },
      { name: "Kelola Hak Akses", allowed: false },
      { name: "Input Transaksi Kasir", allowed: true },
    ],
  },
];

const HakAkses = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">
          Manajemen Hak Akses
        </h1>
        <p className="text-stone-500 mt-1">
          Konfigurasi peran dan izin akses setiap tipe user di dalam sistem.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {roles.map((role, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden flex flex-col"
          >
            <div className="p-6 border-b border-stone-200 flex-1">
              <div className="w-12 h-12 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                <ShieldAlert size={24} />
              </div>
              <h2 className="text-lg font-bold text-stone-800">{role.name}</h2>
              <p className="text-sm text-stone-500 mt-2">{role.description}</p>
            </div>

            <div className="bg-stone-50/50 p-6">
              <h3 className="text-sm font-semibold text-stone-800 mb-4 uppercase tracking-wider">
                Izin Akses:
              </h3>
              <ul className="space-y-3">
                {role.permissions.map((perm, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm">
                    {perm.allowed ? (
                      <CheckCircle2
                        size={18}
                        className="text-emerald-500 shrink-0"
                      />
                    ) : (
                      <XCircle size={18} className="text-stone-300 shrink-0" />
                    )}
                    <span
                      className={
                        perm.allowed
                          ? "text-stone-700 font-medium"
                          : "text-stone-400"
                      }
                    >
                      {perm.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 border-t border-stone-200">
              <button className="w-full py-2 px-4 border border-stone-200 rounded-lg text-stone-600 hover:bg-stone-50 hover:text-amber-600 hover:border-amber-200 transition-colors font-medium text-sm">
                Edit Izin
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HakAkses;
