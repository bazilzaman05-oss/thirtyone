import { useState } from "react";
import { X, Plus, Minus, ShoppingBag } from "lucide-react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Collections from "./components/Collections";
import Products from "./components/Products";
import Editorial from "./components/Editorial";
import Footer from "./components/Footer";
import AuthModal from "./components/AuthModal";

function App() {

  const [authOpen, setAuthOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);

  function addToCart(product) {

    setCart((previous) => {

      const existing = previous.find(
        (item) => item.id === product.id
      );

      if (existing) {

        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );

      }

      return [...previous, { ...product, quantity: 1 }];

    });

    setCartOpen(true);

  }

  function updateQuantity(id, amount) {

    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );

  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#f5f3ed]">

      <Navbar
        onAuth={() => setAuthOpen(true)}
        onCart={() => setCartOpen(true)}
        cartCount={cartCount}
      />

      <main>

        <Hero />

        <Collections />

        <Products onAddToCart={addToCart} />

        <Editorial />

      </main>

      <Footer />

      {authOpen && (
        <AuthModal onClose={() => setAuthOpen(false)} />
      )}

      {cartOpen && (

        <div
          className="fixed inset-0 z-50 bg-black/50"
          onClick={() => setCartOpen(false)}
        >

          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            onClick={(event) => event.stopPropagation()}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#f5f3ed] p-6"
          >

            <div className="flex items-center justify-between border-b border-black/20 pb-5">

              <h2 className="editorial-font text-3xl">
                Your bag ({cartCount})
              </h2>

              <button
                aria-label="Close cart"
                onClick={() => setCartOpen(false)}
              >
                <X size={24} />
              </button>

            </div>

            <div className="flex-1 overflow-y-auto">

              {cart.length === 0 ? (

                <div className="flex h-full flex-col items-center justify-center gap-5">

                  <ShoppingBag size={40} strokeWidth={1} />

                  <p className="text-sm text-black/60">
                    Your shopping bag is empty.
                  </p>

                  <button
                    onClick={() => setCartOpen(false)}
                    className="border-b border-black pb-2 text-xs uppercase"
                  >
                    Continue exploring
                  </button>

                </div>

              ) : (

                cart.map((item) => (

                  <div
                    key={item.id}
                    className="flex gap-5 border-b border-black/15 py-6"
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-28 w-20"
                    />

                    <div className="flex flex-1 flex-col justify-between">

                      <div>
                        <h3 className="text-sm font-medium">
                          {item.name}
                        </h3>

                        <p className="mt-2 text-sm">
                          ₹{item.price.toLocaleString("en-IN")}
                        </p>
                      </div>

                      <div className="flex items-center gap-4">

                        <button
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <Minus size={16} />
                        </button>

                        <span className="text-sm">{item.quantity}</span>

                        <button
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus size={16} />
                        </button>

                      </div>

                    </div>

                    <button
                      aria-label={`Remove ${item.name}`}
                      onClick={() =>
                        setCart((previous) =>
                          previous.filter((product) => product.id !== item.id)
                        )
                      }
                    >
                      <X size={17} />
                    </button>

                  </div>

                ))

              )}

            </div>

            {cart.length > 0 && (

              <div className="border-t border-black/20 pt-6">

                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>

                <button
                  onClick={() => {
                    setCartOpen(false);
                    setAuthOpen(true);
                  }}
                  className="mt-6 w-full bg-black py-4 text-xs uppercase tracking-widest text-white"
                >
                  Continue to sign in
                </button>

                <p className="mt-3 text-center text-xs text-black/50">
                  Checkout will be connected to our backend later.
                </p>

              </div>

            )}

          </aside>

        </div>

      )}

    </div>
  );
}

export default App;