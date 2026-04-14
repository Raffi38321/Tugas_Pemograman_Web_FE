import { useEffect, useState } from "react";
import {
  Coffee,
  Search,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
} from "lucide-react";
import { useApi } from "../hooks/useApi";

type Product = {
  _id: string;
  name: string;
  price: number;
  stock: number;
  isAvailable: boolean;
  photo?: string | null;
};

type CartItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  photo?: string | null;
  stock: number;
};

const Kasir = () => {
  const api = useApi();
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [checkingOut, setCheckingOut] = useState(false);

  useEffect(() => {
    api
      .get("/products")
      .then((json) => setProducts(json.data.products))
      .finally(() => setLoadingProducts(false));
  }, []);

  const available = products.filter(
    (p) => p.isAvailable && p.name.toLowerCase().includes(search.toLowerCase()),
  );

  const addToCart = (p: Product) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.productId === p._id);
      if (existing) {
        if (existing.quantity >= p.stock) return prev;
        return prev.map((c) =>
          c.productId === p._id ? { ...c, quantity: c.quantity + 1 } : c,
        );
      }
      return [
        ...prev,
        {
          productId: p._id,
          name: p.name,
          price: p.price,
          quantity: 1,
          photo: p.photo,
          stock: p.stock,
        },
      ];
    });
  };

  const updateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.productId === productId
            ? { ...c, quantity: c.quantity + delta }
            : c,
        )
        .filter((c) => c.quantity > 0),
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((c) => c.productId !== productId));
  };

  const subtotal = cart.reduce((s, c) => s + c.price * c.quantity, 0);
  const tax = Math.round(subtotal * 0.11);
  const total = subtotal + tax;

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setCheckingOut(true);
    try {
      await api.post("/orders", {
        items: cart.map((c) => ({
          productId: c.productId,
          quantity: c.quantity,
        })),
        status: "Done",
      });
      setCart([]);
      // refresh stok produk
      const json = await api.get("/products");
      setProducts(json.data.products);
      alert("Pembayaran berhasil diproses!");
    } catch (e: any) {
      alert(e.message || "Gagal memproses pembayaran");
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)]">
      {/* Produk */}
      <div className="flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
        <div className="p-4 border-b border-stone-200 space-y-3">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-stone-800 shrink-0">
              Menu Kasir
            </h2>
            <div className="relative w-full max-w-xs">
              <Search
                className="absolute left-3 top-2.5 text-stone-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Cari menu..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          {loadingProducts ? (
            <div className="flex items-center justify-center h-full text-stone-400 text-sm">
              Memuat produk...
            </div>
          ) : available.length === 0 ? (
            <div className="flex items-center justify-center h-full text-stone-400 text-sm">
              Tidak ada produk tersedia
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
              {available.map((p) => {
                const inCart = cart.find((c) => c.productId === p._id);
                const maxReached = inCart ? inCart.quantity >= p.stock : false;
                return (
                  <div
                    key={p._id}
                    onClick={() => !maxReached && addToCart(p)}
                    className={`bg-white border text-center border-stone-200 rounded-xl overflow-hidden transition-all group ${maxReached ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:shadow-md hover:border-amber-500"}`}
                  >
                    <div className="h-32 w-full overflow-hidden bg-stone-100 relative">
                      {p.photo ? (
                        <img
                          src={p.photo}
                          alt={p.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-stone-300">
                          <Coffee size={32} />
                        </div>
                      )}
                      {inCart && (
                        <div className="absolute top-2 right-2 bg-amber-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                          {inCart.quantity}
                        </div>
                      )}
                    </div>
                    <div className="p-3">
                      <h3 className="font-semibold text-stone-800 text-sm mb-1 truncate">
                        {p.name}
                      </h3>
                      <p className="text-amber-600 font-bold text-sm">
                        Rp {p.price.toLocaleString("id-ID")}
                      </p>
                      <p className="text-xs text-stone-400 mt-0.5">
                        Stok: {p.stock}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Keranjang */}
      <div className="w-full lg:w-96 bg-white rounded-xl shadow-sm border border-stone-200 flex flex-col h-[50vh] lg:h-auto">
        <div className="p-4 border-b border-stone-200 flex items-center gap-3">
          <ShoppingCart className="text-amber-600" size={20} />
          <h2 className="text-xl font-bold text-stone-800">Pesanan</h2>
          <div className="ml-auto bg-amber-100 text-amber-800 px-2 py-1 rounded-md text-sm font-semibold">
            {cart.reduce((s, c) => s + c.quantity, 0)} Item
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-stone-400 space-y-3">
              <Coffee size={40} className="opacity-40" />
              <p className="text-sm">Belum ada pesanan</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.productId}
                className="flex gap-3 bg-stone-50 p-3 rounded-lg border border-stone-100"
              >
                <div className="w-14 h-14 rounded-md overflow-hidden bg-stone-200 shrink-0">
                  {item.photo ? (
                    <img
                      src={item.photo}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-stone-400">
                      <Coffee size={18} />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-stone-800 text-sm truncate">
                    {item.name}
                  </h4>
                  <p className="text-stone-500 text-xs mt-0.5">
                    Rp {item.price.toLocaleString("id-ID")}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2 bg-white rounded-lg border border-stone-200 px-2 py-1">
                      <button
                        onClick={() => updateQty(item.productId, -1)}
                        className="text-stone-400 hover:text-amber-600 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-medium w-5 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.productId, 1)}
                        disabled={item.quantity >= item.stock}
                        className="text-stone-400 hover:text-amber-600 transition-colors disabled:opacity-30"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="text-red-400 hover:text-red-600 p-1.5 bg-white rounded-lg border border-red-100 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={15} />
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
              <span>Rp {subtotal.toLocaleString("id-ID")}</span>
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
            disabled={cart.length === 0 || checkingOut}
            className="w-full py-3 rounded-lg font-bold text-white transition-all active:scale-[0.98] bg-amber-600 hover:bg-amber-700 disabled:bg-stone-300 disabled:cursor-not-allowed shadow-amber-600/30 hover:shadow-lg"
          >
            {checkingOut ? "Memproses..." : "Proses Pembayaran"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Kasir;
