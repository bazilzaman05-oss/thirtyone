
export default function Footer() {
  return (
    <footer className="px-6 pb-8 pt-16 lg:px-14">
      <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
        <div className="col-span-2">
          <a
            href="#home"
            className="text-4xl font-bold tracking-[-0.07em]"
          >
            thirtyone.
          </a>

          <p className="mt-5 max-w-xs text-sm leading-7 text-black/60">
            Independent design.
            <br />
            Everyday expression.
            <br />
            Even after you.
          </p>
        </div>

        <div>
          <h3 className="mb-5 text-xs uppercase tracking-widest">
            Explore
          </h3>

          <div className="space-y-3 text-sm">
            <a className="block" href="#collections">
              Collections
            </a>
            <a className="block" href="#shop">
              Shop
            </a>
            <a className="block" href="#collaborations">
              Our story
            </a>
            <a className="block" href="#showroom">
              Showroom
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-xs uppercase tracking-widest">
            Contact
          </h3>

          <div className="space-y-3 text-sm">
            <a
              className="block"
              href="mailto:hello@example.com"
            >
              Email us
            </a>

            <span className="block">
              Instagram
            </span>
          </div>
        </div>
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-black/20 pt-6 text-[10px] uppercase tracking-widest">
        <span>© 2026 thirtyone.</span>

        <span>Independent fashion label — India.</span>

        <a href="#home" className="flex items-center gap-2">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
