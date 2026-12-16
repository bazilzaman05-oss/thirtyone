import { useState } from "react";
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X
} from "lucide-react";

export default function Navbar({ onAuth, onCart, cartCount }) {

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const links = [
    { name: "Collections", href: "#collections" },
    { name: "Shop", href: "#shop" },
    { name: "Collaborations", href: "#collaborations" },
    { name: "Showroom", href: "#showroom" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#f5f3ed]">

      <nav className="flex h-20 items-center justify-between border-b border-black/15 px-6 lg:px-14">

        <button
          className="lg:hidden"
          aria-label="Open menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <a
          href="#home"
          className="text-3xl font-bold tracking-[-0.07em]"
        >
          thirtyone.
        </a>

        <div className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[13px] hover:opacity-50"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-5">

          <button
            aria-label="Search"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <Search size={19} strokeWidth={1.5} />
          </button>

          <button aria-label="Account" onClick={onAuth}>
            <UserRound size={20} strokeWidth={1.5} />
          </button>

          <button
            onClick={onCart}
            aria-label="Open cart"
            className="flex items-center gap-2"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />

            <span className="hidden text-xs sm:block">
              Cart ({cartCount})
            </span>
          </button>

        </div>
      </nav>

      {searchOpen && (
        <div className="border-b border-black/15 px-6 py-5 lg:px-14">
          <form
            action="#shop"
            onSubmit={(e) => {
              e.preventDefault();
              setSearchOpen(false);
              document.getElementById("shop")?.scrollIntoView();
            }}
            className="flex items-center gap-4"
          >
            <Search size={20} />

            <input
              autoFocus
              type="search"
              placeholder="Explore the collection..."
              className="w-full bg-transparent outline-none"
            />

            <button
              type="button"
              aria-label="Close search"
              onClick={() => setSearchOpen(false)}
            >
              <X size={20} />
            </button>
          </form>
        </div>
      )}

      {menuOpen && (
        <div className="absolute w-full border-b border-black/20 bg-[#f5f3ed] px-6 py-8 lg:hidden">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-black/10 py-5 text-lg"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}

    </header>
  );
}