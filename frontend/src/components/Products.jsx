import { useState } from "react";
import { Plus, Heart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "The Essential Tee",
    category: "Clothing",
    price: 899,
    image: "/images/product-1.jpg"
  },
  {
    id: 2,
    name: "Relaxed Overshirt",
    category: "Clothing",
    price: 1899,
    image: "/images/product-2.jpg"
  },
  {
    id: 3,
    name: "Everyday Trousers",
    category: "Clothing",
    price: 1499,
    image: "/images/product-3.jpg"
  },
  {
    id: 4,
    name: "Signature Carryall",
    category: "Accessories",
    price: 1299,
    image: "/images/product-4.jpg"
  }
];

export default function Products({ onAddToCart }) {

  const [category, setCategory] = useState("All");
  const [wishlist, setWishlist] = useState([]);

  const filteredProducts = category === "All"
    ? products
    : products.filter((item) => item.category === category);

  function toggleWishlist(id) {

    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );

  }

  return (
    <section
      id="shop"
      className="scroll-mt-24 border-t border-black/15 px-6 py-20 lg:px-14"
    >

      <div className="flex flex-wrap items-end justify-between gap-6">

        <div>

          <span className="text-xs uppercase tracking-[0.2em]">
            02 / The essentials
          </span>

          <h2 className="editorial-font mt-5 text-5xl lg:text-7xl">
            Selected pieces.
          </h2>

        </div>

        <div className="flex gap-6">

          {["All", "Clothing", "Accessories"].map((item) => (

            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`pb-2 text-xs uppercase tracking-wider ${
                category === item
                  ? "border-b border-black"
                  : "text-black/45"
              }`}
            >
              {item}
            </button>

          ))}

        </div>

      </div>

      <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">

        {filteredProducts.map((product) => (

          <article key={product.id} className="group">

            <div className="relative overflow-hidden bg-[#e9e6de]">

              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="aspect-[3/4] transition-transform duration-700 group-hover:scale-105"
              />

              <button
                aria-label="Toggle wishlist"
                aria-pressed={wishlist.includes(product.id)}
                onClick={() => toggleWishlist(product.id)}
                className="absolute right-4 top-4"
              >
                <Heart
                  size={19}
                  strokeWidth={1.5}
                  fill={wishlist.includes(product.id) ? "black" : "none"}
                />
              </button>

              <button
                onClick={() => onAddToCart(product)}
                aria-label={`Add ${product.name} to cart`}
                className="absolute bottom-3 right-3 bg-[#f5f3ed] p-3 hover:bg-black hover:text-white"
              >
                <Plus size={20} />
              </button>

            </div>

            <div className="mt-4 flex flex-wrap justify-between gap-2">

              <h3 className="text-sm font-medium">
                {product.name}
              </h3>

              <span className="text-sm">
                ₹{product.price.toLocaleString("en-IN")}
              </span>

            </div>

            <p className="mt-2 text-xs text-black/50">
              {product.category}
            </p>

          </article>

        ))}

      </div>

    </section>
  );
}