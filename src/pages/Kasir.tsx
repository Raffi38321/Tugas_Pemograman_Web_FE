import { useState } from "react";
import {
  Coffee,
  Search,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
} from "lucide-react";

// Mock Data
const categories = ["Semua", "Coffee", "Non-Coffee", "Pastry", "Snack"];
const products = [
  {
    id: 1,
    name: "Caffe Latte",
    price: 28000,
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Cappuccino",
    price: 30000,
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Americano",
    price: 22000,
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1551030173-122aabc4489c?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Caramel Macchiato",
    price: 35000,
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Matcha Latte",
    price: 32000,
    category: "Non-Coffee",
    image:
      "https://images.unsplash.com/photo-1536401045231-69331e24740e?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Chocolate Hazelnut",
    price: 30000,
    category: "Non-Coffee",
    image:
      "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 7,
    name: "Butter Croissant",
    price: 20000,
    category: "Pastry",
    image:
      "https://images.unsplash.com/photo-1549903072-7e6e0d2dc1fa?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 8,
    name: "Almond Brownie",
    price: 25000,
    category: "Pastry",
    image:
      "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 9,
    name: "French Fries",
    price: 18000,
    category: "Snack",
    image:
      "https://images.unsplash.com/photo-1576107246590-549bde97a922?q=80&w=200&auto=format&fit=crop",
  },
];

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

const Kasir = () => {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);

  const filteredProducts = products.filter(
    (product) =>
      (activeCategory === "Semua" || product.category === activeCategory) &&
      product.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const addToCart = (product: any) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, increment: number) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === id) {
          const newQuantity = item.quantity + increment;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      }),
    );
  };

  const removeFromCart = (id: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const calculateSubtotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const tax = calculateSubtotal() * 0.11; // 11% tax
  const total = calculateSubtotal() + tax;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    alert("Pesanan berhasil diproses!");
    setCart([]);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)]">
      {/* Product List Section */}
      <div className="flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
        {/* Header & Controls */}
        <div className="p-4 border-b border-stone-200 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-stone-800">Menu Kasir</h2>
            <div className="relative w-full max-w-xs hidden sm:block">
              <input
                type="text"
                placeholder="Cari menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-shadow"
              />
              <Search
                className="absolute left-3 top-2.5 text-stone-400"
                size={18}
              />
            </div>
          </div>

          {/* Mobile Search */}
          <div className="relative w-full sm:hidden">
            <input
              type="text"
              placeholder="Cari menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <Search
              className="absolute left-3 top-2.5 text-stone-400"
              size={18}
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-amber-600 text-white"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => addToCart(product)}
                className="bg-white border text-center border-stone-200 rounded-xl overflow-hidden cursor-pointer hover:shadow-md hover:border-amber-500 transition-all group"
              >
                <div className="h-32 w-full overflow-hidden bg-stone-100 relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-stone-800 text-sm mb-1 truncate">
                    {product.name}
                  </h3>
                  <p className="text-amber-600 font-bold text-sm">
                    Rp {product.price.toLocaleString("id-ID")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart/Order Section */}
      <div className="w-full lg:w-96 bg-white rounded-xl shadow-sm border border-stone-200 flex flex-col h-[50vh] lg:h-auto">
        <div className="p-4 border-b border-stone-200 flex items-center gap-3">
          <ShoppingCart className="text-amber-600" />
          <h2 className="text-xl font-bold text-stone-800">Pesanan Saat Ini</h2>
          <div className="ml-auto bg-amber-100 text-amber-800 px-2 py-1 rounded-md text-sm font-semibold">
            {cart.reduce((sum, item) => sum + item.quantity, 0)} Item
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-stone-400 space-y-4">
              <Coffee size={48} className="opacity-50" />
              <p>Belum ada pesanan</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 bg-stone-50 p-3 rounded-lg border border-stone-100"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-md object-cover border border-stone-200"
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-stone-800 text-sm">
                    {item.name}
                  </h4>
                  <p className="text-stone-500 text-xs mt-1">
                    Rp {item.price.toLocaleString("id-ID")}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2 bg-white rounded-lg border border-stone-200 px-2 py-1">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="text-stone-400 hover:text-amber-600 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="text-stone-400 hover:text-amber-600 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-400 hover:text-red-600 p-1.5 bg-white rounded-lg border border-red-100 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-4 border-t border-stone-200 bg-stone-50 rounded-b-xl">
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-stone-500 text-sm">
              <span>Subtotal</span>
              <span>Rp {calculateSubtotal().toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between text-stone-500 text-sm">
              <span>Pajak (11%)</span>
              <span>Rp {tax.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between font-bold text-stone-800 text-lg pt-2 border-t border-stone-200">
              <span>Total</span>
              <span className="text-amber-600">
                Rp {total.toLocaleString("id-ID")}
              </span>
            </div>
          </div>
          <button
            onClick={handleCheckout}
            disabled={cart.length === 0}
            className={`w-full py-3 rounded-lg font-bold text-white transition-all transform active:scale-[0.98] ${
              cart.length === 0
                ? "bg-stone-300 cursor-not-allowed"
                : "bg-amber-600 hover:bg-amber-700 hover:shadow-lg shadow-amber-600/30"
            }`}
          >
            Proses Pembayaran
          </button>
        </div>
      </div>
    </div>
  );
};

export default Kasir;
