import { Bell as BellIcon, Search as SearchIcon, Menu } from "lucide-react";

export const Topbar = () => {
  return (
    <header className="h-16 bg-white border-b border-stone-200 flex items-center justify-between px-6 shadow-sm z-10 sticky top-0">
      <div className="flex items-center gap-4">
        <button className="text-stone-500 hover:text-stone-800 md:hidden">
          <Menu size={20} />
        </button>
        <div className="relative hidden md:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon size={18} className="text-stone-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-stone-200 rounded-md leading-5 bg-stone-50 text-stone-900 placeholder-stone-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-amber-500 focus:border-amber-500 sm:text-sm transition-colors"
            placeholder="Cari menu, bahan baku..."
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-stone-400 hover:text-stone-600 transition-colors">
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          <BellIcon size={20} />
        </button>
        <div className="text-sm text-right hidden lg:block">
          <span className="block font-medium text-stone-800">
            12 Maret 2026
          </span>
          <span className="block text-stone-500 text-xs">Pukul 14:30 WIB</span>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
