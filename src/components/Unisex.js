import React from "react";

function Unisex() {
  return (
    <section className="w-full bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 text-white px-4 md:px-10 py-10 md:py-14">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-amber-300/80 mb-3 md:mb-4">
          Unisex Salon Experience
        </p>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-6 mb-8 md:mb-10">
          <div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-head text-white leading-tight">
              Style for <span className="text-amber-300">Him</span> &{" "}
              <span className="text-amber-300">Her</span>
            </h2>
            <p className="mt-3 md:mt-4 text-sm md:text-base text-zinc-200/80 max-w-xl font-desc">
              Premium unisex salon jaha men aur women dono ke liye grooming,
              hair aur skincare services ek hi classy space me milti hain.
            </p>
          </div>

          <div className="flex items-center gap-3 md:gap-4">
            <div className="h-px w-10 md:w-16 bg-amber-300/70" />
            <p className="text-[11px] md:text-xs tracking-[0.25em] uppercase text-zinc-300/80">
              Unisex • Luxury • Modern
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1.1fr,1.1fr,1.1fr] gap-5 md:gap-7 items-stretch">
          {/* Male card */}
          <div className="relative group rounded-3xl overflow-hidden bg-zinc-900/60 border border-zinc-700/60 shadow-[0_18px_45px_rgba(0,0,0,0.6)]">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
            <img
              src="./assist/gallery/img2.jpg"
              alt="Gents grooming"
              className="w-full h-64 md:h-80 object-cover scale-105 group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] md:text-xs uppercase tracking-[0.25em] text-amber-200/80">
                  For Him
                </p>
                <h3 className="mt-1 md:mt-2 text-lg md:text-2xl font-semibold">
                  Gents Grooming
                </h3>
                <p className="mt-1 text-[11px] md:text-xs text-zinc-200/90 max-w-xs">
                  Precision haircuts, beard styling, facials aur head spa
                  modern gentlemen ke liye.
                </p>
              </div>
              <div className="hidden sm:flex flex-col items-center gap-1">
                <span className="h-9 w-9 rounded-full border border-amber-300/60 flex items-center justify-center text-xs">
                  VIP
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-300/80">
                  Men
                </span>
              </div>
            </div>
          </div>

          {/* Center info card */}
          <div className="order-first md:order-none flex flex-col items-center justify-center text-center rounded-3xl bg-zinc-900/80 border border-zinc-700/80 px-6 py-8 md:px-7 md:py-9 shadow-[0_18px_45px_rgba(0,0,0,0.55)]">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-300/10 border border-amber-300/40 mb-4">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] md:text-xs uppercase tracking-[0.25em] text-amber-200">
                Unisex Salon
              </span>
            </div>

            <h3 className="text-xl md:text-2xl font-semibold mb-2">
              One Space. Two Energies.
            </h3>
            <p className="text-xs md:text-sm text-zinc-200/90 max-w-xs font-desc mb-5">
              Men & women dono ke liye thoughtfully designed zones – comfort,
              privacy aur aesthetics ke sath.
            </p>

            <div className="flex items-center justify-center gap-4 md:gap-6 text-[11px] md:text-xs text-zinc-300/90">
              <div className="flex flex-col items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                <span>Gents Area</span>
              </div>
              <div className="h-px w-8 bg-zinc-600" />
              <div className="flex flex-col items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-rose-400" />
                <span>Ladies Area</span>
              </div>
            </div>
          </div>

          {/* Female card */}
          <div className="relative group rounded-3xl overflow-hidden bg-zinc-900/60 border border-zinc-700/60 shadow-[0_18px_45px_rgba(0,0,0,0.6)]">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
            <img
              src="./assist/gallery/img5.jpg"
              alt="Ladies salon"
              className="w-full h-64 md:h-80 object-cover scale-105 group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] md:text-xs uppercase tracking-[0.25em] text-rose-200/80">
                  For Her
                </p>
                <h3 className="mt-1 md:mt-2 text-lg md:text-2xl font-semibold">
                  Ladies Salon
                </h3>
                <p className="mt-1 text-[11px] md:text-xs text-zinc-200/90 max-w-xs">
                  Hair color, styling, makeup, skin rituals aur bridal
                  makeovers har occasion ke liye.
                </p>
              </div>
              <div className="hidden sm:flex flex-col items-center gap-1">
                <span className="h-9 w-9 rounded-full border border-rose-300/60 flex items-center justify-center text-xs">
                  PRO
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-300/80">
                  Women
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Unisex;