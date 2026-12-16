import { ArrowUpRight } from "lucide-react";

export default function Collections() {

  const collections = [
    {
      number: "01",
      name: "The Everyday Edit",
      image: "/images/collection-1.jpg",
      description: "Modern essentials for everyday living."
    },
    {
      number: "02",
      name: "An Independent State",
      image: "/images/collection-2.jpg",
      description: "Individuality without boundaries."
    },
    {
      number: "03",
      name: "Objects of Expression",
      image: "/images/collection-3.jpg",
      description: "Details that define the difference."
    }
  ];

  return (
    <section
      id="collections"
      className="scroll-mt-24 px-6 py-20 lg:px-14 lg:py-28"
    >

      <div className="mb-12 flex items-end justify-between border-b border-black/20 pb-8">

        <div>
          <span className="text-xs uppercase tracking-[0.2em]">
            01 / Selected collections
          </span>

          <h2 className="editorial-font mt-5 text-5xl tracking-tight lg:text-7xl">
            Collections.
          </h2>
        </div>

        <a
          href="#shop"
          className="hidden items-center gap-3 text-xs uppercase sm:flex"
        >
          Explore all
          <ArrowUpRight size={17} />
        </a>

      </div>

      <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

        {collections.map((item, index) => (

          <a
            href="#shop"
            key={item.number}
            className={`group block ${index === 1 ? "lg:mt-24" : ""}`}
          >

            <div className="relative overflow-hidden">

              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="aspect-[3/4] transition-transform duration-700 group-hover:scale-105"
              />

              <span className="editorial-font absolute left-5 top-4 text-5xl text-white">
                {item.number}
              </span>

            </div>

            <div className="mt-5 flex items-center justify-between">

              <h3 className="text-lg font-medium">
                {item.name}
              </h3>

              <ArrowUpRight size={20} strokeWidth={1.4} />

            </div>

            <p className="mt-2 text-sm text-black/55">
              {item.description}
            </p>

          </a>

        ))}

      </div>

    </section>
  );
}