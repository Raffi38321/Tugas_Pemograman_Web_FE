import { NavLink } from "react-router-dom";
import {
  Coffee,
  Package,
  Users,
  ShieldAlert,
  LayoutDashboard,
} from "lucide-react";

const Sidebar = () => {
  const menuItems = [
    { title: "Dashboard", path: "/", icon: <LayoutDashboard size={20} /> },
    { title: "Data Produk", path: "/produk", icon: <Coffee size={20} /> },
    { title: "Bahan Baku", path: "/bahan-baku", icon: <Package size={20} /> },
    { title: "Data Pegawai", path: "/pegawai", icon: <Users size={20} /> },
    { title: "Hak Akses", path: "/hak-akses", icon: <ShieldAlert size={20} /> },
  ];

  return (
    <aside className="w-64 bg-stone-900 text-stone-300 flex flex-col min-h-screen transition-all duration-300">
      <div className="flex items-center justify-center h-16 border-b border-stone-800">
        <div className="flex items-center gap-2 text-stone-100 font-bold text-xl tracking-wider">
          <Coffee className="text-amber-600" size={24} />
          <span>BREW SYS</span>
        </div>
      </div>
      <nav className="flex-1 py-4">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-6 py-3 transition-colors duration-200 ${
                    isActive
                      ? "bg-amber-900/30 text-amber-500 border-r-4 border-amber-600 font-medium"
                      : "hover:bg-stone-800 hover:text-stone-100"
                  }`
                }
              >
                {item.icon}
                <span>{item.title}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-stone-800">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-stone-800/50">
          <div className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold">
            A
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-stone-100">
              Admin Utama
            </span>
            <span className="text-xs text-stone-500">Administrator</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
