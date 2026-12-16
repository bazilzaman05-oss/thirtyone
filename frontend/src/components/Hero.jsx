import { ArrowDownRight, ArrowRight } from "lucide-react";

export default function Hero() {

  return (
    <section
      id="home"
      className="mx-auto max-w-[1800px] px-6 pb-12 pt-8 lg:px-14 lg:pt-12"
    >

      <div className="mb-6 flex items-center justify-between text-[10px] uppercase tracking-[0.2em]">
        <span>Independent fashion label</span>
        <span>Edition — 001</span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">

        <div className="relative flex flex-col justify-between lg:col-span-4">

          <div>

            <span className="text-xs uppercase tracking-[0.25em]">
              A different point of view.
            </span>

            <h1 className="editorial-font mt-8 text-[58px] leading-[0.98] tracking-[-0.06em] sm:text-[80px] lg:text-[clamp(55px,6.2vw,110px)]">
              Beyond
              <br />
              the
              <br />
              ordinary.
            </h1>

            <p className="mt-8 max-w-[250px] text-sm leading-7 text-black/65">
              Thoughtfully considered pieces.
              An expression of individuality,
              simplicity and everyday living.
            </p>

            <a
              href="#collections"
              className="mt-8 inline-flex items-center gap-6 border-b border-black pb-3 text-xs uppercase tracking-widest"
            >
              Discover collection
              <ArrowRight size={16} />
            </a>

          </div>

          <div className="mt-10 flex items-end justify-between">

            <span className="editorial-font text-7xl leading-none lg:text-9xl">
              01
            </span>

            <ArrowDownRight size={45} strokeWidth={0.8} />

          </div>

        </div>

        <div className="relative lg:col-span-5">

          <img
            src="/images/hero-main.jpg"
            alt="Thirtyone fashion editorial"
            className="aspect-[3/4] h-full max-h-[730px] object-cover"
          />

          <div className="absolute bottom-0 left-0 bg-[#f5f3ed] px-4 py-3 text-[10px] uppercase tracking-widest">
            Fig. 01 — The everyday edit
          </div>

        </div>

        <div className="relative flex flex-col justify-end lg:col-span-3">

          <div className="mb-6 hidden justify-end lg:flex">
            <span className="vertical-text text-[10px] uppercase tracking-[0.25em]">
              Form follows feeling — thirtyone.
            </span>
          </div>

          <img
            src="/images/hero-detail.jpg"
            alt="Collection fabric and styling details"
            className="aspect-[3/4] max-h-[340px]"
          />

          <div className="mt-4 flex justify-between text-[10px] uppercase tracking-wider">
            <span>Detail / 001</span>
            <span>2026</span>
          </div>

          <p className="mt-6 text-xs leading-6 text-black/60">
            Designed to be lived in.
            <br />
            Made to stay with you.
          </p>

        </div>

      </div>

      <div className="mt-12 flex justify-between border-t border-black/20 pt-5 text-[10px] uppercase tracking-[0.2em]">
        <span>thirtyone® — Independent design</span>
        <span>Even after you.</span>
      </div>

    </section>
  );
}