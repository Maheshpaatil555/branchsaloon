import React from "react";

function Unisex() {
  return (
    <section className="w-full bg-background px-4 md:px-10 py-10 md:py-14">
      <div className="max-w-6xl mx-auto">
        {/* Top label */}
        <p className="text-[11px] md:text-xs uppercase tracking-[0.25em] text-[#b18a83] font-desc mb-2">
          UNISEX SALON
        </p>

        {/* Heading + description */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-6 mb-8 md:mb-10">
          <div>
            <h2 className="text-2xl md:text-4xl font-head text-heading leading-snug">
              Premium care for{" "}
              <span className="text-[#895e58]">both him &amp; her</span>
            </h2>
            <p className="mt-3 md:mt-4 text-sm md:text-base text-[#6f5450] max-w-xl font-desc">
              A calm, modern unisex space where men and women get hair, grooming
              and skincare under one roof with a clean, soft and polished finish.
            </p>
          </div>

          <div className="flex items-center gap-3 md:gap-4">
            <div className="h-px w-10 md:w-16 bg-[#d2b2aa]" />
            <p className="text-[11px] md:text-xs tracking-[0.25em] uppercase text-[#6f5450] font-desc">
              Unisex • Comfortable • Subtle
            </p>
          </div>
        </div>

        {/* Cards row */}
        <div className="grid grid-cols-1 md:grid-cols-[1.05fr,1.1fr,1.05fr] gap-5 md:gap-7 items-stretch">
          {/* Male card */}
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <img
              src="./assist/gallery/img2.jpg"
              alt="Gents grooming"
              className="w-full h-48 md:h-56 object-cover"
            />
            <div className="p-4 md:p-5">
              <p className="text-[11px] md:text-xs uppercase tracking-[0.25em] text-[#895e58] font-desc">
                For Him
              </p>
              <h3 className="mt-1.5 text-lg md:text-xl font-head text-heading">
                Clean Gents Grooming
              </h3>
              <p className="mt-2 text-[12px] md:text-sm text-[#6f5450] font-desc">
                Haircuts, beard styling, head massage and quick clean‑ups designed
                to keep everyday looks neat, fresh and easy to maintain.
              </p>
            </div>
          </div>

          {/* Center info card */}
          <div className="order-first md:order-none bg-[#f7eeec] rounded-3xl border border-[#e0c8c2] px-6 py-7 md:px-7 md:py-8 flex flex-col justify-center items-start text-left">
            <h3 className="text-xl md:text-2xl font-head text-heading mb-2">
              One salon, made for everyone.
            </h3>
            <p className="text-[13px] md:text-sm text-[#6f5450] font-desc mb-4 max-w-md">
              Whether you walk in alone, as a couple or with family, the space is
              designed to feel warm, relaxed and welcoming with soft music, warm
              lighting and friendly staff.
            </p>

            <div className="grid grid-cols-2 gap-3 w-full max-w-xs text-[11px] md:text-xs text-[#6f5450] font-desc">
              <div className="bg-white/80 border border-[#e2d2cf] rounded-2xl px-3 py-2">
                <div className="font-semibold text-heading mb-0.5">
                  Separate zones
                </div>
                <div>Dedicated areas for gents and ladies, with the same cozy vibe.</div>
              </div>
              <div className="bg-white/80 border border-[#e2d2cf] rounded-2xl px-3 py-2">
                <div className="font-semibold text-heading mb-0.5">
                  Everyday friendly
                </div>
                <div>From daily touch‑ups to special occasions, services fit every day.</div>
              </div>
            </div>
          </div>

          {/* Female card */}
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <img
              src="./assist/gallery/img5.jpg"
              alt="Ladies salon"
              className="w-full h-48 md:h-56 object-cover"
            />
            <div className="p-4 md:p-5">
              <p className="text-[11px] md:text-xs uppercase tracking-[0.25em] text-[#895e58] font-desc">
                For Her
              </p>
              <h3 className="mt-1.5 text-lg md:text-xl font-head text-heading">
                Soft Glam &amp; Care
              </h3>
              <p className="mt-2 text-[12px] md:text-sm text-[#6f5450] font-desc">
                Hair styling, skin rituals and makeup from basic to party looks,
                focused on enhancing your natural beauty without overdoing it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Unisex;