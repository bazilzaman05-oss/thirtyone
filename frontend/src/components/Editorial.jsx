import { ArrowUpRight } from "lucide-react";

export default function Editorial() {

  return (
    <>

      <section
        id="collaborations"
        className="scroll-mt-24 border-t border-black/15 px-6 py-20 lg:px-14 lg:py-28"
      >

        <div className="grid items-center gap-12 lg:grid-cols-12">

          <div className="relative lg:col-span-7">

            <img
              src="/images/editorial.jpg"
              alt="Thirtyone creative editorial"
              loading="lazy"
              className="aspect-[4/3]"
            />

            <span className="editorial-font absolute bottom-4 left-5 text-7xl text-white lg:text-9xl">
              03
            </span>

          </div>

          <div className="lg:col-span-4 lg:col-start-9">

            <span className="text-xs uppercase tracking-[0.2em]">
              03 / Our philosophy
            </span>

            <h2 className="editorial-font mt-6 text-5xl leading-[1.05] lg:text-7xl">
              More than
              <br />
              what you
              <br />
              wear.
            </h2>

            <p className="mt-8 max-w-sm text-sm leading-7 text-black/65">
              thirtyone is an independent expression of
              everyday style. A space where simplicity,
              individuality and thoughtful design come together.
            </p>

            <a
              href="#showroom"
              className="mt-8 inline-flex items-center gap-5 border-b border-black pb-3 text-xs uppercase tracking-widest"
            >
              Explore our story
              <ArrowUpRight size={18} />
            </a>

          </div>

        </div>

      </section>

      <section
        id="showroom"
        className="scroll-mt-24 border-y border-black/15 px-6 py-16 lg:px-14"
      >

        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">

          <span className="text-xs uppercase tracking-widest">
            04 / Showroom
          </span>

          <h2 className="editorial-font text-5xl italic lg:text-7xl">
            Even after you.
          </h2>

          <a
            href="mailto:hello@example.com"
            className="flex items-center gap-4 border-b border-black pb-3 text-xs uppercase tracking-widest"
          >
            Get in touch
            <ArrowUpRight size={17} />
          </a>

        </div>

      </section>

    </>
  );
}