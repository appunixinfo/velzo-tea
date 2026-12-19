import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CartCheckoutDrawer from "./components/CartCheckoutDrawer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import WhatsAppButton from "./components/WhatsAppButton";
import Wholesale from "./pages/Wholesale";
import Business from "./pages/Business";
import PremixOrder from "./pages/PremixOrder";


const CART_STORAGE_KEY = "velzo_cart";

export default function App() {
  // 1. Load saved cart from localStorage on initial render
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);

  // 2. Sync cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [cart]);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: (Number(i.qty) || 0) + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id, newQty) => {
    const qty = Math.floor(Number(newQty));
    setCart((prev) =>
      !Number.isFinite(qty) || qty <= 0
        ? prev.filter((i) => i.id !== id)
        : prev.map((i) => (i.id === id ? { ...i, qty } : i))
    );
  };

  const handleRemove = (id) => setCart((prev) => prev.filter((i) => i.id !== id));
  const cartCount = cart.reduce((sum, i) => sum + (Number(i.qty) || 0), 0);

  return (
    <BrowserRouter>
      <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products onAddToCart={handleAddToCart} />} />
        <Route path="/wholesale" element={<Wholesale />} />
        <Route path="/business" element={<Business />} />
        <Route path="/premix-order" element={<PremixOrder />} />
      </Routes>
      <CartCheckoutDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClearCart={() => setCart([])}
      />
      <WhatsAppButton />
    </BrowserRouter>
  );
}
