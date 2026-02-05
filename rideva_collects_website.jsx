import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, ShoppingCart, Instagram, Mail, Plus, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const PRODUCTS = [
  { id: 1, name: "Minimal Wear", price: 1299, description: "Clean, modern everyday fashion." },
  { id: 2, name: "Handpicked Accessories", price: 799, description: "Carefully curated accessories." },
  { id: 3, name: "Everyday Essentials", price: 999, description: "Comfort meets durability." },
];

export default function RidevaCollects() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: p.qty + delta } : p))
        .filter((p) => p.qty > 0)
    );
  };

  const total = cart.reduce((sum, p) => sum + p.price * p.qty, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-neutral-100 text-neutral-900">
      {/* Header */}
      <header className="px-6 py-6 flex justify-between items-center max-w-6xl mx-auto">
        <h1 className="text-xl font-bold">Rideva Collects</h1>
        <div className="relative">
          <ShoppingCart />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full px-2">
              {cart.reduce((s, p) => s + p.qty, 0)}
            </span>
          )}
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 py-16 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Curated Fashion & Lifestyle
        </motion.h2>
        <p className="text-neutral-600 mb-6">Shop premium picks made for everyday elegance.</p>
        <Button className="rounded-2xl px-6">
          <ShoppingBag className="mr-2 h-4 w-4" /> Start Shopping
        </Button>
      </section>

      {/* Products */}
      <section className="px-6 py-12 max-w-6xl mx-auto">
        <h3 className="text-2xl font-semibold mb-8 text-center">Shop Products</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {PRODUCTS.map((product) => (
            <Card key={product.id} className="rounded-2xl shadow-sm">
              <CardContent className="p-6">
                <div className="h-32 bg-neutral-200 rounded-xl mb-4" />
                <h4 className="font-medium text-lg">{product.name}</h4>
                <p className="text-sm text-neutral-500 mt-1">{product.description}</p>
                <p className="font-semibold mt-2">₹{product.price}</p>
                <Button
                  onClick={() => addToCart(product)}
                  className="mt-4 w-full rounded-xl"
                >
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {{/* Cart */}
      <section className="px-6 py-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold mb-6">Your Cart</h3>
          {cart.length === 0 ? (
            <p className="text-neutral-500">Your cart is empty.</p>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-neutral-500">₹{item.price} × {item.qty}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="icon" variant="outline" onClick={() => updateQty(item.id, -1)}>
                      <Minus size={14} />
                    </Button>
                    <Button size="icon" variant="outline" onClick={() => updateQty(item.id, 1)}>
                      <Plus size={14} />
                    </Button>
                  </div>
                </div>
              ))}
              <div className="flex justify-between font-semibold text-lg pt-4 border-t">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Checkout */}
      <section className="px-6 py-16 bg-neutral-50">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl font-semibold mb-6">Checkout</h3>
          <div className="grid gap-4">
            <input placeholder="Full Name" className="p-3 border rounded-xl" />
            <input placeholder="Phone Number" className="p-3 border rounded-xl" />
            <input placeholder="Email" className="p-3 border rounded-xl" />
            <textarea placeholder="Delivery Address" className="p-3 border rounded-xl" />
            <Button className="rounded-xl mt-4">Pay ₹{total} (Razorpay)</Button>
            <p className="text-xs text-neutral-500">* Payment gateway integration ready (Razorpay)</p>
          </div>
        </div>
      </section>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-10 bg-neutral-900 text-neutral-200">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm">© {new Date().getFullYear()} Rideva Collects. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white"><Instagram /></a>
            <a href="mailto:contact@ridevacollects.com" className="hover:text-white"><Mail /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
