import { NavLink } from "react-router-dom";
import {
  Coffee,
  Package,
  Users,
  ShieldAlert,
  LayoutDashboard,
  ShoppingCart,
  X,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar = ({ isOpen, setIsOpen }: SidebarProps) => {
  const menuItems = [
    { title: "Dashboard", path: "/", icon: <LayoutDashboard size={20} /> },
    { title: "Kasir", path: "/kasir", icon: <ShoppingCart size={20} /> },
    { title: "Data Produk", path: "/produk", icon: <Coffee size={20} /> },
    { title: "Bahan Baku", path: "/bahan-baku", icon: <Package size={20} /> },
    { title: "Data Pegawai", path: "/pegawai", icon: <Users size={20} /> },
    { title: "Hak Akses", path: "/hak-akses", icon: <ShieldAlert size={20} /> },
  ];

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 w-64 bg-stone-900 text-stone-300 flex flex-col min-h-screen transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between h-16 px-6 border-b border-stone-800">
        <div className="flex items-center gap-2 text-stone-100 font-bold text-xl tracking-wider">
          <Coffee className="text-amber-600" size={24} />
          <span>BREW SYS</span>
        </div>
        <button
          className="md:hidden text-stone-400 hover:text-stone-100 focus:outline-none"
          onClick={() => setIsOpen(false)}
        >
          <X size={24} />
        </button>
      </div>
      <nav className="flex-1 py-4 overflow-y-auto custom-scrollbar">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                onClick={() => setIsOpen(false)}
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
        <div className="flex items-center gap-3 p-3 rounded-lg bg-stone-800/50 hover:bg-stone-800 transition-colors cursor-pointer">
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
