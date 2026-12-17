import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { categories, money, products } from "./data";

// Tailwind classes are kept in JSX (not App.css).
const serif = "font-display";
const eyebrow = "text-[10px] font-bold tracking-[.14em] uppercase";
const textLink = "inline-block border-b border-ink pb-2 text-xs font-semibold transition-opacity hover:opacity-50";
const pageEnter = "motion-safe:animate-[page-in_.65s_ease_both]";
const reveal = "opacity-0 translate-y-12 transition-all duration-1000 ease-out motion-reduce:opacity-100 motion-reduce:translate-y-0";
const tilePositions = [
  "left-[15%] top-[10px] w-[28%] max-[1000px]:left-[14%] max-[1000px]:w-[32%] max-[650px]:self-start",
  "left-[64%] top-[360px] w-[23%] max-[1000px]:left-[62%] max-[1000px]:top-[290px] max-[1000px]:w-[27%] max-[650px]:self-end",
  "left-[30%] top-[660px] w-[25%] max-[1000px]:left-[25%] max-[1000px]:top-[600px] max-[1000px]:w-[30%] max-[650px]:self-start",
  "left-[68%] top-[1050px] w-[24%] max-[1000px]:left-[65%] max-[1000px]:top-[880px] max-[1000px]:w-[29%] max-[650px]:self-end",
  "left-[13%] top-[1250px] w-[29%] max-[1000px]:left-[10%] max-[1000px]:top-[1080px] max-[1000px]:w-[33%] max-[650px]:self-start",
];

function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!window.IntersectionObserver) {
      elements.forEach((el) => { el.classList.remove("opacity-0", "translate-y-12"); el.classList.add("opacity-100", "translate-y-0"); });
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("opacity-0", "translate-y-12");
          entry.target.classList.add("opacity-100", "translate-y-0");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" });
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return null;
}

function Header({ cartCount }) {
  const navClass = ({ isActive }) => `relative whitespace-nowrap text-[11px] font-bold after:absolute after:-bottom-3 after:left-0 after:h-px after:w-full after:origin-left after:bg-ink after:transition-transform after:duration-300 ${isActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"} max-[650px]:text-[10px]`;
  return (
    <header className="relative z-20 grid min-h-[105px] grid-cols-[1fr_auto_1fr] items-center gap-8 bg-white px-[clamp(25px,5vw,94px)] max-[1000px]:min-h-[85px] max-[1000px]:grid-cols-[1fr_auto] max-[1000px]:gap-[18px] max-[1000px]:px-[5%] max-[1000px]:py-6 max-[650px]:px-5 max-[650px]:pt-5 max-[650px]:pb-6">
      <Link to="/" aria-label="thirtyone home" className={`${serif} whitespace-nowrap text-[26px] font-bold italic tracking-[-.09em] max-[650px]:text-2xl`}>thirtyone<span className="text-neutral-500">.</span></Link>
      <nav aria-label="Main navigation" className="flex items-center gap-[clamp(20px,3.8vw,75px)] max-[1000px]:col-span-2 max-[1000px]:row-start-2 max-[1000px]:justify-center max-[1000px]:gap-11 max-[650px]:justify-start max-[650px]:gap-6 max-[650px]:overflow-x-auto max-[650px]:pb-2">
        <NavLink to="/" end className={navClass}>Collections</NavLink>
        <NavLink to="/editorial" className={navClass}>Editorial</NavLink>
        <NavLink to="/story" className={navClass}>Our story</NavLink>
      </nav>
      <Link to="/cart" className="justify-self-end whitespace-nowrap text-[11px] font-bold max-[1000px]:col-start-2 max-[1000px]:row-start-1 max-[650px]:text-[10px]">Cart <span className="font-medium">({cartCount})</span></Link>
    </header>
  );
}

function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-[18px] border-t border-neutral-200 px-[clamp(25px,5vw,94px)] py-[38px] text-[10px] max-[650px]:gap-[15px] max-[650px]:px-6 max-[650px]:py-[30px]">
      <Link to="/" className={`${serif} text-[22px] font-bold italic tracking-[-.07em]`}>thirtyone.</Link>
      <span className="max-[650px]:w-full">Independent expression. Even after you.</span>
      <span>© 2026 thirtyone.</span>
      <a className="hover:underline" href="mailto:hello@example.com">Contact ↗</a>
      <button className="hover:underline" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top ↑</button>
    </footer>
  );
}

function CategoryTile({ category, index }) {
  const navigate = useNavigate();
  const goToCategory = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const destination = `/collection/${category.slug}`;
    if (document.startViewTransition) {
      document.startViewTransition(() => flushSync(() => navigate(destination)));
    } else navigate(destination);
  };
  return (
    <Link data-reveal to={`/collection/${category.slug}`} onClick={goToCategory} aria-label={`Explore ${category.name} collection`}
      className={`group absolute z-10 block min-w-0 ${reveal} ${tilePositions[index]} max-[650px]:relative max-[650px]:top-auto max-[650px]:left-auto max-[650px]:w-[83%]`}>
      <span className={`${serif} absolute -top-[37px] -left-[18px] z-20 text-[41px] leading-none font-bold max-[650px]:-top-[30px] max-[650px]:-left-3 max-[650px]:text-[35px]`}>{index + 1}</span>
      <div className="relative aspect-[4/4.8] w-full overflow-hidden bg-neutral-200" style={{ viewTransitionName: `look-${category.slug}` }}>
        <img className="h-full w-full object-cover saturate-[.68] transition-[transform,filter] duration-1000 group-hover:scale-[1.075] group-hover:saturate-100" src={category.image} alt={`${category.name} clothing editorial`} />
        <span className="absolute inset-x-0 bottom-0 translate-y-full bg-white/95 px-5 py-[18px] text-[11px] transition-transform duration-300 group-hover:translate-y-0 max-[650px]:hidden">Explore collection ↗</span>
      </div>
      <span className="absolute top-[2px] -right-6 text-[9px] font-bold tracking-[.08em] [writing-mode:vertical-rl] max-[650px]:-right-[18px]">THIRTYONE / {category.name.toUpperCase()}</span>
      <div className="mt-[13px] flex items-center justify-between gap-3"><strong className={`${serif} text-[25px] font-medium max-[650px]:text-[22px]`}>{category.name}</strong><span className="text-[9px] tracking-[.08em]">LOOK {category.number} ↗</span></div>
    </Link>
  );
}

function Home() {
  return (
    <main>
      <section aria-label="thirtyone collections" className="relative mx-auto flex h-[185px] max-w-[1500px] items-start justify-between px-[clamp(30px,6vw,100px)] py-[42px] max-[1000px]:h-40 max-[650px]:h-[135px] max-[650px]:px-6 max-[650px]:py-[25px]">
        <div className="rotate-180 text-[9px] tracking-[.12em] text-neutral-600 [writing-mode:vertical-rl]">NEW FORMS OF EXPRESSION — 2026</div>
        <div className="ml-auto text-[10px] font-semibold tracking-[.11em]">ISSUE 001 <span className="text-neutral-300">/</span> INDIA</div>
        <div className="absolute top-[50px] left-[52%] text-[11px] leading-[1.9] max-[650px]:top-7 max-[650px]:left-[43%]">Five ways of being.<br />One point of view.</div>
        <div className="absolute top-[30px] bottom-0 left-[10%] w-px bg-neutral-300 max-[650px]:left-[17%]" />
      </section>
      <section aria-label="Browse clothing categories" className="relative mx-auto h-[1850px] max-w-[1500px] max-[1000px]:h-[1550px] max-[650px]:flex max-[650px]:h-auto max-[650px]:flex-col max-[650px]:items-stretch max-[650px]:gap-[90px] max-[650px]:px-[25px] max-[650px]:pt-20 max-[650px]:pb-[120px]">
        <h1 className={`${serif} pointer-events-none absolute top-[170px] left-[49%] z-0 m-0 whitespace-nowrap text-[clamp(55px,7vw,115px)] leading-[1.12] font-bold tracking-[-.055em] text-ghost max-[1000px]:top-[120px] max-[1000px]:left-[45%] max-[1000px]:text-[8vw] max-[650px]:top-0 max-[650px]:left-[25px] max-[650px]:text-[clamp(43px,11vw,70px)]`}>We'll show it<span className="text-neutral-200">.</span></h1>
        <span className="absolute top-[140px] left-[4.7%] rotate-180 text-[9px] tracking-[.16em] text-neutral-500 [writing-mode:vertical-rl] max-[650px]:hidden">THIRTYONE — A STUDY IN EVERYDAY STYLE</span>
        <span className="absolute top-[480px] right-[4.7%] text-[9px] tracking-[.16em] text-neutral-500 [writing-mode:vertical-rl] max-[650px]:hidden">SCROLL TO DISCOVER — ISSUE 001</span>
        {categories.map((category, index) => <CategoryTile key={category.slug} category={category} index={index} />)}
        <div data-reveal className={`absolute top-[975px] left-[12%] z-0 ${reveal} max-[1000px]:top-[880px] max-[650px]:relative max-[650px]:top-auto max-[650px]:left-auto max-[650px]:mt-2`}>
          <span className="text-[9px] tracking-[.15em]">THE COLLECTIONS / 001—005</span>
          <p className={`${serif} my-5 text-[clamp(50px,6.2vw,90px)] leading-[1.15] font-bold text-neutral-200 max-[650px]:text-[62px]`}>Dress like<br /><em className="font-normal">yourself.</em></p>
          <span className="text-[9px] tracking-[.15em]">FIND YOUR WAY THROUGH THE EDIT.</span>
        </div>
      </section>
      <section data-reveal className={`border-t border-neutral-100 px-6 pt-[120px] pb-[150px] text-center ${reveal} max-[650px]:px-5 max-[650px]:pt-[90px] max-[650px]:pb-[100px]`}>
        <span className="text-[10px] tracking-[.17em]">THIRTYONE — INDEPENDENT FASHION LABEL</span>
        <h2 className={`${serif} my-[35px] text-[clamp(60px,10vw,150px)] leading-none tracking-[-.06em] text-neutral-200 max-[650px]:text-[clamp(53px,11vw,80px)]`}>even after you.</h2>
        <Link to="/story" className={textLink}>Discover our story ↗</Link>
      </section>
    </main>
  );
}

function ProductCard({ product }) {
  return (
    <Link data-reveal to={`/product/${product.id}`} className={`group block ${reveal}`}>
      <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
        <img className="h-full w-full object-cover saturate-75 transition-transform duration-700 group-hover:scale-[1.065]" src={product.image} alt={product.name} />
        <span className="absolute inset-x-0 bottom-0 translate-y-full bg-white p-[15px] text-[10px] tracking-[.08em] transition-transform duration-300 group-hover:translate-y-0 max-[650px]:hidden">VIEW PIECE ↗</span>
      </div>
      <div className="mt-[15px] flex justify-between gap-3 max-[650px]:block">
        <div><h3 className="mb-[7px] text-xs font-semibold">{product.name}</h3><p className="text-[10px] text-neutral-500">{product.colors}</p></div>
        <strong className="whitespace-nowrap text-[11px] max-[650px]:mt-[10px] max-[650px]:block">{money(product.price)}</strong>
      </div>
    </Link>
  );
}

function CollectionPage() {
  const { slug } = useParams();
  const category = categories.find((item) => item.slug === slug);
  const [sort, setSort] = useState("featured");
  if (!category) return <NotFound />;
  const items = products.filter((product) => product.category === slug);
  const sorted = [...items].sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : 0);
  return (
    <main className={pageEnter}>
      <div className="flex flex-wrap items-center gap-3 px-[clamp(25px,6vw,100px)] pt-[22px] pb-[35px] text-[10px] tracking-[.04em] max-[650px]:px-[25px] max-[650px]:pt-5 max-[650px]:pb-[25px]"><Link className="hover:underline" to="/">Collections</Link><span className="text-neutral-400">/</span><span>{category.name}</span></div>
      <section className="grid min-h-[670px] grid-cols-[52%_48%] max-[1000px]:min-h-[580px] max-[650px]:block">
        <div className="h-[min(78vh,790px)] min-h-[580px] overflow-hidden bg-neutral-100 max-[1000px]:min-h-[500px] max-[650px]:h-[62vh] max-[650px]:min-h-[390px]" style={{ viewTransitionName: `look-${category.slug}` }}>
          <img className="h-full w-full object-cover motion-safe:animate-[cover-in_1.2s_ease_both]" src={category.image} alt={`${category.name} collection`} />
        </div>
        <div className="relative flex flex-col items-start justify-center px-[12%] py-20 max-[650px]:px-[30px] max-[650px]:py-[65px]">
          <span className={eyebrow}>THIRTYONE / COLLECTION {category.number}</span>
          <h1 className={`${serif} my-[30px] text-[clamp(70px,9vw,145px)] leading-none tracking-[-.06em] text-neutral-200 max-[650px]:text-[85px]`}>{category.name}<span className="text-neutral-300">.</span></h1>
          <p className={`${serif} mb-[18px] text-[clamp(21px,2.1vw,31px)] leading-[1.4]`}>{category.subtitle}</p>
          <p className="mb-[35px] max-w-[420px] text-[13px] leading-8 text-neutral-500">{category.description}</p>
          <a className={textLink} href="#pieces">Explore the pieces ↘</a>
          <span className="absolute top-1/2 right-6 text-[9px] tracking-[.15em] [writing-mode:vertical-rl] max-[650px]:hidden">ISSUE 001 — EVEN AFTER YOU</span>
        </div>
      </section>
      <section id="pieces" className="px-[clamp(25px,6vw,100px)] pt-[100px] pb-[120px] max-[650px]:px-5 max-[650px]:pt-[65px] max-[650px]:pb-[90px]">
        <div className="mb-[45px] flex items-end justify-between border-b border-neutral-200 pb-[30px] max-[650px]:flex-col max-[650px]:items-start max-[650px]:gap-[25px]">
          <div><span className={eyebrow}>THE EDIT / {category.number}</span><h2 className={`${serif} mt-3 text-[clamp(35px,4.5vw,65px)] tracking-[-.04em]`}>Selected pieces</h2></div>
          <div className="flex items-center gap-[14px] text-[11px]"><span className="mr-5 text-neutral-500">{items.length} pieces</span><label htmlFor="sort">Sort</label><select id="sort" value={sort} onChange={(event) => setSort(event.target.value)} className="border-b border-neutral-400 bg-transparent p-2 outline-none"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
        </div>
        <div className="grid grid-cols-4 gap-7 max-[1000px]:grid-cols-2 max-[650px]:gap-x-[15px] max-[650px]:gap-y-[30px]">{sorted.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>
      <div className="flex items-center justify-between border-t border-neutral-100 px-[clamp(25px,6vw,100px)] py-10"><span className="text-[10px] tracking-widest">CONTINUE EXPLORING</span><Link className={`${serif} text-[25px]`} to={`/collection/${categories[(categories.findIndex((c) => c.slug === slug) + 1) % categories.length].slug}`}>Next collection ↗</Link></div>
    </main>
  );
}

function ProductPage({ addToCart }) {
  const { id } = useParams();
  const product = products.find((item) => item.id === id);
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  useEffect(() => { setSize("M"); setQuantity(1); setAdded(false); }, [id]);
  if (!product) return <NotFound />;
  return (
    <main className={`${pageEnter} pb-[120px]`}>
      <div className="flex flex-wrap items-center gap-3 px-[clamp(25px,6vw,100px)] pt-[22px] pb-[35px] text-[10px]"><Link to="/" className="hover:underline">Collections</Link><span>/</span><Link className="hover:underline" to={`/collection/${product.category}`}>{product.categoryName}</Link><span>/</span><span>{product.name}</span></div>
      <section className="grid grid-cols-[53%_47%] max-[1000px]:grid-cols-2 max-[650px]:block">
        <div className="h-[min(80vh,800px)] min-h-[580px] overflow-hidden bg-neutral-100 max-[650px]:h-[60vh] max-[650px]:min-h-[400px]"><img className="h-full w-full object-cover" src={product.image} alt={product.name} /></div>
        <div className="flex flex-col items-start px-[clamp(35px,8vw,125px)] py-[65px] max-[1000px]:p-10 max-[650px]:px-[25px] max-[650px]:py-[45px]">
          <span className={eyebrow}>THIRTYONE / {product.categoryName.toUpperCase()}</span>
          <h1 className={`${serif} my-[22px] text-[clamp(40px,4vw,66px)] leading-[1.15] tracking-[-.04em]`}>{product.name}</h1>
          <p className="mb-[30px] text-xl">{money(product.price)}</p>
          <p className="mb-[35px] text-[13px] leading-[1.9] text-neutral-600">A piece from the {product.categoryName.toLowerCase()} edit. Designed for everyday expression.</p>
          <div className="my-[14px] text-[10px] font-bold tracking-[.09em]">COLOURS — {product.colors}</div>
          <div className="my-[14px] text-[10px] font-bold tracking-[.09em]">SELECT SIZE</div>
          <div className="flex gap-[10px]">{product.sizes.map((s) => <button key={s} type="button" aria-pressed={size === s} onClick={() => setSize(s)} className={`h-11 min-w-11 border transition-colors ${size === s ? "border-ink bg-ink text-white" : "border-neutral-300 bg-white hover:border-ink hover:bg-ink hover:text-white"}`}>{s}</button>)}</div>
          <div className="my-[14px] text-[10px] font-bold tracking-[.09em]">QUANTITY</div>
          <div className="flex h-11 w-max items-center gap-4 border border-neutral-300"><button className="h-[42px] w-[42px] text-lg" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity">−</button><span className="min-w-[10px] text-center text-xs">{quantity}</span><button className="h-[42px] w-[42px] text-lg" onClick={() => setQuantity(Math.min(10, quantity + 1))} aria-label="Increase quantity">+</button></div>
          <button type="button" className="mt-[35px] mb-5 flex w-full max-w-[350px] justify-between border border-ink bg-ink px-[30px] py-[18px] text-left text-xs font-semibold text-white transition-colors hover:bg-white hover:text-ink" onClick={() => { addToCart(product, size, quantity); setAdded(true); }}>{added ? "Added to bag ✓" : "Add to bag ↗"}</button>
          <Link to="/cart" className={textLink}>View bag ↗</Link>
          <p className="mt-[30px] max-w-[400px] text-[11px] leading-[1.8] text-neutral-500">Sample product listing for the frontend preview. Actual stock and checkout will connect to Django later.</p>
        </div>
      </section>
    </main>
  );
}

function CartPage({ cart, updateCart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return (
    <main className={`${pageEnter} min-h-[70vh] px-[clamp(25px,8vw,140px)] pt-20 pb-[150px] max-[650px]:px-6 max-[650px]:pt-[70px] max-[650px]:pb-[110px]`}>
      <span className={eyebrow}>THIRTYONE / YOUR BAG</span><h1 className={`${serif} my-[50px] text-[clamp(75px,10vw,155px)] leading-none tracking-[-.065em] text-neutral-200 max-[650px]:text-[72px]`}>Your bag<span className="text-neutral-300">.</span></h1>
      {cart.length === 0 ? (
        <div className="py-10"><p className="mb-[25px] text-sm">Your bag is currently empty.</p><Link className={textLink} to="/">Explore collections ↗</Link></div>
      ) : (
        <>
          <div className="max-w-[950px]">{cart.map((item) => <div key={`${item.id}-${item.size}`} className="grid grid-cols-[125px_1fr_auto] items-center gap-7 border-b border-neutral-100 py-[22px] max-[650px]:grid-cols-[90px_1fr] max-[650px]:gap-[15px]">
            <img className="h-[150px] w-[125px] object-cover max-[650px]:h-[120px] max-[650px]:w-[90px]" src={item.image} alt={item.name} />
            <div><h2 className={`${serif} mb-[10px] text-[22px] max-[650px]:text-lg`}>{item.name}</h2><p className="text-xs text-neutral-500">Size {item.size} / {item.categoryName}</p><button type="button" className="mt-3 border-b border-neutral-400 pb-1 text-[11px]" onClick={() => removeFromCart(item.id, item.size)}>Remove</button></div>
            <div className="flex flex-col items-end gap-5 max-[650px]:col-start-2 max-[650px]:flex-row max-[650px]:items-center max-[650px]:justify-between"><strong className="text-[13px]">{money(item.price * item.quantity)}</strong><div className="flex h-[35px] items-center gap-2 border border-neutral-300"><button className="h-[33px] w-[34px]" onClick={() => updateCart(item.id, item.size, item.quantity - 1)}>−</button><span className="text-xs">{item.quantity}</span><button className="h-[33px] w-[34px]" onClick={() => updateCart(item.id, item.size, item.quantity + 1)}>+</button></div></div>
          </div>)}</div>
          <div className="flex max-w-[950px] justify-between py-[35px] text-base"><span>Subtotal</span><strong>{money(total)}</strong></div>
          <p className="mt-[30px] max-w-[400px] text-[11px] leading-[1.8] text-neutral-500">Checkout isn't connected yet. Orders and payments will be handled by the Django backend.</p>
          <Link className={textLink} to="/">Continue exploring ↗</Link>
        </>
      )}
    </main>
  );
}

function EditorialPage() {
  return (
    <main className={`${pageEnter} min-h-[70vh] px-[clamp(25px,8vw,140px)] pt-20 pb-[150px] max-[650px]:px-6 max-[650px]:pt-[70px] max-[650px]:pb-[110px]`}>
      <span className={eyebrow}>ISSUE 001 / EDITORIAL</span>
      <h1 className={`${serif} my-[50px] text-[clamp(75px,10vw,155px)] leading-none tracking-[-.065em] text-neutral-200 max-[650px]:text-[72px]`}>We'll show it<span className="text-neutral-300">.</span></h1>
      <p className={`${serif} mb-[70px] max-w-[650px] text-[23px] leading-[1.6]`}>Five different moods. One independent point of view. Explore the collection through the images.</p>
      <div className="grid grid-cols-12 gap-x-7 gap-y-[60px] max-[650px]:grid-cols-2 max-[650px]:gap-x-[15px] max-[650px]:gap-y-[45px]">
        {categories.map((category, index) => <Link data-reveal key={category.slug} to={`/collection/${category.slug}`} className={`group col-span-4 ${reveal} ${index === 1 ? "mt-[120px] max-[650px]:mt-[70px]" : ""} ${index === 2 ? "mt-[240px] max-[650px]:mt-0" : ""} ${index === 3 ? "col-start-2 col-end-6 max-[650px]:col-auto" : ""} ${index === 4 ? "col-start-8 col-end-12 mt-[150px] max-[650px]:col-auto max-[650px]:mt-0" : ""} max-[650px]:col-span-1`}>
          <img className="aspect-[3/4] w-full object-cover saturate-[.7] transition-transform duration-700 group-hover:scale-[.98]" src={category.image} alt={`${category.name} editorial`} />
          <span className="mt-4 block text-[11px]">{String(index + 1).padStart(2, "0")} / {category.name} ↗</span>
        </Link>)}
      </div>
    </main>
  );
}

function StoryPage() {
  return (
    <main className={`${pageEnter} grid min-h-[78vh] grid-cols-2 max-[650px]:block`}>
      <div><img className="h-full max-h-[900px] w-full object-cover max-[650px]:h-[55vh]" src={categories[4].image} alt="thirtyone fashion editorial" /></div>
      <div className="flex flex-col items-start justify-center px-[12%] py-[90px] max-[1000px]:px-[9%] max-[1000px]:py-[55px] max-[650px]:px-7 max-[650px]:py-[65px]">
        <span className={eyebrow}>THIRTYONE / OUR STORY</span>
        <h1 className={`${serif} my-[35px] text-[clamp(65px,8vw,125px)] leading-[1.05] tracking-[-.06em] text-neutral-200 max-[650px]:text-[76px]`}>even<br />after you<span className="text-neutral-300">.</span></h1>
        <p className="max-w-[480px] text-sm leading-8 text-neutral-600">thirtyone is an independent clothing label built around expression, individuality, and the pieces we choose to live in.</p>
        <p className="mt-4 max-w-[480px] text-sm leading-8 text-neutral-600">Some things stay with you longer than the moment. That's the idea behind the name and the clothes.</p>
        <Link to="/" className={`${textLink} mt-[30px]`}>Explore collections ↗</Link>
      </div>
    </main>
  );
}

function NotFound() {
  return <main className={`${pageEnter} min-h-[70vh] px-[clamp(25px,8vw,140px)] py-20`}><span className={eyebrow}>ERROR / 404</span><h1 className={`${serif} my-[50px] text-[clamp(75px,10vw,155px)] leading-none tracking-[-.065em] text-neutral-200`}>Not found<span>.</span></h1><p>That page doesn't exist.</p><Link className={`${textLink} mt-8`} to="/">Return to collections ↗</Link></main>;
}

export default function App() {
  const [cart, setCart] = useState(() => {
    try { const value = JSON.parse(localStorage.getItem("thirtyone-cart") || "[]"); return Array.isArray(value) ? value : []; } catch { return []; }
  });
  useEffect(() => { localStorage.setItem("thirtyone-cart", JSON.stringify(cart)); }, [cart]);
  const addToCart = (product, size, quantity) => setCart((previous) => {
    const existing = previous.find((item) => item.id === product.id && item.size === size);
    if (existing) return previous.map((item) => item.id === product.id && item.size === size ? { ...item, quantity: Math.min(10, item.quantity + quantity) } : item);
    return [...previous, { ...product, size, quantity }];
  });
  const updateCart = (id, size, quantity) => setCart((previous) => quantity <= 0 ? previous.filter((item) => !(item.id === id && item.size === size)) : previous.map((item) => item.id === id && item.size === size ? { ...item, quantity: Math.min(10, quantity) } : item));
  const removeFromCart = (id, size) => setCart((previous) => previous.filter((item) => !(item.id === id && item.size === size)));
  useReveal();
  return <div id="top" className="min-h-screen overflow-x-hidden bg-white text-ink"><ScrollToTop /><Header cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} /><Routes><Route path="/" element={<Home />} /><Route path="/collection/:slug" element={<CollectionPage />} /><Route path="/product/:id" element={<ProductPage addToCart={addToCart} />} /><Route path="/cart" element={<CartPage cart={cart} updateCart={updateCart} removeFromCart={removeFromCart} />} /><Route path="/editorial" element={<EditorialPage />} /><Route path="/story" element={<StoryPage />} /><Route path="*" element={<NotFound />} /></Routes><Footer /></div>;
}
