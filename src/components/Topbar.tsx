import { Bell as BellIcon, Search as SearchIcon, Menu } from "lucide-react";

interface TopbarProps {
  onMenuClick: () => void;
}

export const Topbar = ({ onMenuClick }: TopbarProps) => {
  return (
    <header className="h-16 bg-white border-b border-stone-200 flex items-center justify-between px-4 md:px-6 shadow-sm z-10 sticky top-0 shrink-0">
      <div className="flex items-center gap-4 w-full md:w-auto">
        <button
          className="text-stone-500 hover:text-stone-800 md:hidden focus:outline-none p-2 -ml-2 rounded-md hover:bg-stone-100"
          onClick={onMenuClick}
        >
          <Menu size={24} />
        </button>
        <div className="relative hidden md:block flex-1 sm:w-64 lg:w-96">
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
      <div className="flex items-center gap-3 md:gap-4 shrink-0">
        <button className="md:hidden text-stone-500 hover:text-stone-800 p-2 rounded-md hover:bg-stone-100">
          <SearchIcon size={20} />
        </button>
        <button className="relative p-2 text-stone-400 hover:text-stone-600 transition-colors rounded-md hover:bg-stone-100">
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          <BellIcon size={20} />
        </button>
        <div className="text-sm text-right hidden lg:block border-l border-stone-200 pl-4 ml-2">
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
