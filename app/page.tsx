"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const menuItems = ["About", "Our Products", "Contact"];

const strawberryDecorations = [
  {
    src: "/strawberry/alitle_left_strawberry.png",
    alt: "Decorative strawberry left",
    className:
      "left-[-2%] top-[52%] h-20 w-20 sm:left-[0%] sm:top-[54%] sm:h-28 sm:w-28 lg:left-[2%] lg:h-44 lg:w-44 xl:left-[-7%] 2xl:left-[-11%]",
    imageClass: "object-contain blur-[1.1px] opacity-65 saturate-90",
    motionClass: "strawberry-float-slow",
  },
  {
    src: "/strawberry/half_strawberry.png",
    alt: "Decorative strawberry top",
    className:
      "left-[15%] top-[10%] h-16 w-16 sm:left-[18%] sm:h-20 sm:w-20 lg:left-[22%] lg:h-28 lg:w-28 xl:left-[13%] 2xl:left-[9%]",
    imageClass: "object-contain blur-[0.4px] opacity-70 saturate-90",
    motionClass: "strawberry-float",
  },
  {
    src: "/strawberry/right_strawberry.png",
    alt: "Decorative strawberry right",
    className:
      "right-[6%] top-[12%] h-16 w-16 sm:right-[8%] sm:h-20 sm:w-20 lg:right-[10%] lg:h-28 lg:w-28 xl:right-[2%] 2xl:right-[-4%]",
    imageClass: "object-contain blur-[0.5px] opacity-70 saturate-90",
    motionClass: "strawberry-float-fast",
  },
  {
    src: "/strawberry/left_strawberry.png",
    alt: "Decorative strawberry bottom left",
    className:
      "bottom-[-6%] left-[18%] h-20 w-20 sm:left-[19%] sm:h-24 sm:w-24 lg:left-[22%] lg:h-34 lg:w-34 xl:left-[12%] 2xl:left-[8%]",
    imageClass: "object-contain blur-[0.8px] opacity-65 saturate-85",
    motionClass: "strawberry-float",
  },
  {
    src: "/strawberry/middle_strawberry.png",
    alt: "Decorative strawberry bottom right",
    className:
      "bottom-[-5%] right-[13%] h-24 w-24 sm:right-[14%] sm:h-28 sm:w-28 lg:right-[17%] lg:h-40 lg:w-40 xl:right-[9%] 2xl:right-[4%]",
    imageClass: "object-contain blur-[0.8px] opacity-65 saturate-85",
    motionClass: "strawberry-float-slow",
  },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

type LoadPhase = "loading" | "zooming" | "done";

function LoadingScreen({ phase }: { phase: LoadPhase }) {
  if (phase === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden select-none ${
        phase === "zooming" ? "loading-overlay-exit pointer-events-none" : ""
      }`}
      style={{ backgroundColor: "#efcf5a" }}
    >
      <div
        className="loading-ring absolute rounded-full border-2 border-[#1a0c04]/10"
        style={{ width: 420, height: 420 }}
      />
      <div
        className="loading-ring absolute rounded-full border border-[#1a0c04]/06"
        style={{ width: 600, height: 600, animationDelay: "0.4s" }}
      />
      <div
        className="loading-ring absolute rounded-full border border-[#1a0c04]/04"
        style={{ width: 800, height: 800, animationDelay: "0.8s" }}
      />

      <div
        className={`mb-6 flex flex-col items-center gap-1 ${
          phase === "zooming" ? "loading-text-exit" : ""
        }`}
      >
        <p
          className={`text-[10px] font-bold uppercase text-[#1a0c04]/50 ${
            phase === "loading" ? "loading-text-pulse" : ""
          }`}
          style={{ letterSpacing: "0.32em" }}
        >
          Fresh Everyday
        </p>
      </div>

      <div
        className={`relative ${
          phase === "loading" ? "loading-donut-appear" : "loading-donut-zoom"
        }`}
        style={{ width: 260, height: 260 }}
      >
        <div
          className="absolute inset-6 rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(200,124,26,0.25) 0%, transparent 70%)",
            filter: "blur(16px)",
          }}
        />
        <Image
          src="/donuts/strawberry_donuts.png"
          alt="J.CO Strawberry Donut"
          fill
          className="object-contain drop-shadow-[0_20px_40px_rgba(141,108,31,0.30)]"
          priority
        />
      </div>

      <div
        className={`mt-8 flex flex-col items-center gap-2 ${
          phase === "zooming" ? "loading-text-exit" : ""
        }`}
      >
        <h1
          className="font-black text-[#1a0c04] leading-none"
          style={{
            fontFamily: "'Georgia', 'Times New Roman', serif",
            fontSize: "clamp(2.8rem, 8vw, 4.5rem)",
            letterSpacing: "-0.04em",
          }}
        >
          J.CO
        </h1>
        <p
          className={`text-[10px] font-bold uppercase text-[#1a0c04]/40 ${
            phase === "loading" ? "loading-text-pulse" : ""
          }`}
          style={{ letterSpacing: "0.26em", animationDelay: "0.3s" }}
        >
          Donuts &amp; Coffee
        </p>
      </div>

      {phase === "loading" && (
        <div className="mt-10 flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="rounded-full bg-[#1a0c04]/25"
              style={{
                width: 6,
                height: 6,
                animation: `ring-pulse 1.2s ease-in-out infinite`,
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const aboutRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [menuOpen, setMenuOpen] = useState(false);

  const [loadPhase, setLoadPhase] = useState<LoadPhase>("loading");

  useEffect(() => {
    const t1 = setTimeout(() => setLoadPhase("zooming"), 700);
    const t2 = setTimeout(() => setLoadPhase("done"), 1900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const els = aboutRef.current?.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!els) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = (entry.target as HTMLElement).dataset.reveal!;
            setRevealed((prev) => ({ ...prev, [key]: true }));
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const els = productsRef.current?.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!els) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = (entry.target as HTMLElement).dataset.reveal!;
            setRevealed((prev) => ({ ...prev, [key]: true }));
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const reveal = (key: string, delay = 0): React.CSSProperties => ({
    opacity: revealed[key] ? 1 : 0,
    transform: revealed[key] ? "translateY(0)" : "translateY(32px)",
    transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
  });

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: string
  ) => {
    e.preventDefault();
    const idMap: Record<string, string> = {
      About: "about",
      "Our Products": "products",
      Contact: "contact",
    };
    const targetId = idMap[item];
    if (targetId) {
      scrollToSection(targetId);
      setMenuOpen(false);
    }
  };

  return (
    <>
      <LoadingScreen phase={loadPhase} />

      <main className="min-h-screen text-[#111111]">

        <div className="bg-[#efcf5a] px-6 py-6 sm:px-10 lg:px-16">

        <nav className="relative mx-auto w-full max-w-6xl">
          <div className="flex items-center justify-between rounded-full border border-[#111111]/15 bg-[#fff6d8]/60 px-4 py-2.5 shadow-[0_10px_28px_rgba(17,17,17,0.10)] backdrop-blur-md sm:px-6 sm:py-3">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="relative h-9 w-24 sm:h-11 sm:w-32 lg:h-12 lg:w-36">
                <Image
                  src="/logo/jco_logo.png"
                  alt="JCO Logo"
                  fill
                  className="object-contain object-left"
                  priority
                />
              </div>
              <div className="hidden h-6 w-px bg-[#111111]/20 sm:block" />
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.20em] text-[#111111]/60 sm:block sm:text-xs">
                Fresh Everyday
              </span>
            </div>

            <ul className="hidden items-center gap-1 text-xs font-semibold tracking-wide text-[#111111] md:flex md:gap-2 lg:gap-3">
              {menuItems.map((item) => (
                <li key={item}>
                  <a
                    href={item === "About" ? "#about" : item === "Our Products" ? "#products" : "#contact"}
                    onClick={(e) => handleNavClick(e, item)}
                    className="rounded-full px-3 py-1.5 transition-all duration-200 hover:bg-[#111111] hover:text-[#fff6d8] sm:px-4 sm:py-2"
                  >
                    {item}
                  </a>
                </li>
              ))}
              <li>
                <a href="#" className="ml-1 rounded-full bg-[#111111] px-4 py-1.5 text-[#fff6d8] transition-all duration-200 hover:bg-[#333] sm:px-5 sm:py-2">
                  Order Now
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-2 md:hidden">
              <a href="#" className="rounded-full bg-[#111111] px-3.5 py-1.5 text-xs font-bold text-[#fff6d8]">
                Order
              </a>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Toggle menu"
                className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-full border border-[#111111]/15 bg-white/40"
              >
                <span className={`h-[2px] w-5 rounded-full bg-[#111111] origin-center transition-all duration-300 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
                <span className={`h-[2px] w-5 rounded-full bg-[#111111] transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
                <span className={`h-[2px] w-5 rounded-full bg-[#111111] origin-center transition-all duration-300 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
              </button>
            </div>
          </div>

          <div
            className={`absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-[#111111]/10 bg-[#fff6d8]/95 shadow-xl backdrop-blur-md transition-all duration-300 md:hidden ${menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"}`}
          >
            <ul className="flex flex-col p-3 gap-1">
              {menuItems.map((item) => (
                <li key={item}>
                  <a
                    href={item === "About" ? "#about" : item === "Our Products" ? "#products" : "#contact"}
                    onClick={(e) => handleNavClick(e, item)}
                    className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#111111] transition-all hover:bg-[#111111]/08"
                  >
                    {item}
                  </a>
                </li>
              ))}
              <li className="mt-1">
                <a
                  href="#"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl bg-[#111111] px-4 py-3 text-center text-sm font-bold text-[#fff6d8] transition-all hover:bg-[#333]"
                >
                  Order Now
                </a>
              </li>
            </ul>
          </div>
        </nav>

        <section className="mx-auto flex min-h-[calc(100svh-80px)] w-full max-w-[1500px] items-center justify-center py-6 sm:min-h-[calc(100vh-120px)] sm:py-12">
          <div className="relative flex h-[300px] w-full items-center justify-center overflow-visible sm:h-[480px] lg:h-[640px]">
            {strawberryDecorations.map((item) => (
              <div key={item.src} className={`absolute z-0 ${item.className}`}>
                <div className="absolute inset-2 rounded-full bg-sky-300/16 blur-2xl" />
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className={`${item.motionClass} ${item.imageClass} drop-shadow-[0_8px_14px_rgba(30,64,175,0.16)]`}
                />
              </div>
            ))}
            <h1 className="z-10 flex select-none items-center whitespace-nowrap text-center font-extrabold uppercase leading-none tracking-[-0.06em] text-[#fff7dc]/92 drop-shadow-[0_8px_0_rgba(147,111,28,0.18)]" style={{ fontSize: "clamp(2.4rem, 12vw, 11.5rem)" }}>
              <span className="-mr-[5%]">J. CO</span>
              <span className="-ml-[4%]">Donuts</span>
            </h1>
            <div className="absolute left-1/2 top-1/2 z-30 h-56 w-56 -translate-x-1/2 -translate-y-1/2 sm:h-96 sm:w-96 lg:h-[30rem] lg:w-[30rem] xl:h-[34rem] xl:w-[34rem]">
              <div className="donut-shadow-rotate absolute inset-10 rounded-full bg-[#8d6c1f]/14 blur-3xl" />
              <div className="donut-rotate absolute inset-0">
                <Image
                  src="/donuts/strawberry_donuts.png"
                  alt="Strawberry donut"
                  fill
                  className="object-contain drop-shadow-[0_16px_24px_rgba(141,108,31,0.22)]"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        </div>

        <div className="bg-white px-6 sm:px-10 lg:px-16">

        <section
          id="about"
          ref={aboutRef}
          className="mx-auto w-full max-w-[1360px] pb-16 pt-10 lg:pb-36 lg:pt-24"
        >

          <div
            className="mb-0 border-t border-[#111111]/12 pt-10"
            data-reveal="r1"
            style={reveal("r1")}
          >
            <div className="flex flex-col gap-0 lg:flex-row lg:items-end lg:justify-between">
              <div className="mb-4 lg:mb-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-[#b5620a] sm:text-xs">
                  — Tentang Kami
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-[#111111]/10 lg:w-20 lg:flex-none" />
                <span className="rounded-full border border-[#b5620a]/30 bg-[#efcf5a]/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#8a4a08]">
                  Est. 2006
                </span>
              </div>
            </div>
          </div>

          <div
            className="relative flex flex-col items-start gap-6 overflow-visible pt-4 lg:flex-row lg:items-center lg:gap-0 lg:pt-0"
            data-reveal="r2"
            style={reveal("r2", 80)}
          >
            <div className="flex-1">
              <h2
                className="select-none text-[#1a0c04]"
                style={{
                  fontFamily: "'Georgia', 'Times New Roman', serif",
                  fontSize: "clamp(3rem, 9.5vw, 10.5rem)",
                  fontWeight: 900,
                  lineHeight: 1.18,
                  letterSpacing: "-0.05em",
                }}
              >
                <span className="block">Dibuat</span>
                <span
                  className="block"
                  style={{
                    color: "transparent",
                    WebkitTextStroke: "0.5px rgba(26,12,4,0.30)",
                    letterSpacing: "-0.04em",
                  }}
                >
                  dengan
                </span>
                <span
                  className="block"
                  style={{
                    color: "#c87c1a",
                    fontStyle: "italic",
                    letterSpacing: "-0.06em",
                  }}
                >
                  Hati.
                </span>
              </h2>
            </div>

            <div className="relative w-full flex-shrink-0 sm:w-[80%] lg:w-[42%] lg:mt-16 xl:mt-20">
              <div className="absolute inset-0 rounded-[3rem] bg-[#efcf5a]/18 blur-3xl" />
              <div className="relative w-full overflow-hidden rounded-[2rem] border border-[#111111]/08 bg-[#fdf8ee] p-5 shadow-[0_24px_64px_rgba(26,12,4,0.10)] sm:p-8">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#b5620a]/60">
                    Featured Donut
                  </span>
                  <span className="rounded-full bg-[#efcf5a]/50 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#8a4a08]">
                    Best Seller
                  </span>
                </div>
                <div className="relative mx-auto h-52 w-52 sm:h-72 sm:w-72 lg:h-64 lg:w-64 xl:h-72 xl:w-72">
                  <div className="absolute inset-4 rounded-full bg-[#c87c1a]/10 blur-2xl" />
                  <Image
                    src="/donuts/chocolate_donuts.png"
                    alt="Chocolate donut with white drizzle"
                    fill
                    className="donut-rotate object-contain drop-shadow-[0_16px_32px_rgba(26,12,4,0.22)]"
                  />
                </div>
                <div className="mt-4 border-t border-[#111111]/08 pt-4">
                  <p
                    className="text-lg font-black text-[#1a0c04] sm:text-2xl"
                    style={{ fontFamily: "'Georgia', serif" }}
                  >
                    Chocolate Drizzle
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#1a0c04]/50">
                    Glazur cokelat lembut dengan sentuhan drizzle putih yang ikonik.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="mt-12 grid grid-cols-1 gap-8 border-t border-[#111111]/10 pt-10 lg:mt-16 lg:grid-cols-[1fr_2px_1fr] lg:gap-0 lg:pt-12"
            data-reveal="r3"
            style={reveal("r3", 120)}
          >
            <div className="pr-0 lg:pr-12">
              <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.26em] text-[#b5620a]/70">
                01 — Awal Mula
              </p>
              <p
                className="text-2xl font-black leading-[1.2] text-[#1a0c04] sm:text-3xl lg:text-4xl"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Sebuah mimpi kecil yang menjadi gerakan rasa.
              </p>
            </div>
            <div className="hidden w-px bg-[#111111]/10 lg:block" />
            <div className="pl-0 lg:pl-12">
              <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.26em] text-[#b5620a]/70">
                Kisah kami
              </p>
              <p className="text-base leading-[1.85] text-[#1a0c04]/65 sm:text-lg">
                J.CO lahir dari keyakinan sederhana — bahwa donut bukan sekadar makanan,
                melainkan sebuah pengalaman. Pendiri kami, Johnny Andrean, bermimpi
                menghadirkan cita rasa kelas dunia ke meja makan keluarga Indonesia.
                Dan pada 2006, mimpi itu menjadi nyata.
              </p>
              <p className="mt-5 text-base leading-[1.85] text-[#1a0c04]/45 sm:text-lg">
                Hari ini, J.CO telah hadir di lebih dari 200 gerai — dari Jakarta
                hingga mancanegara. Tapi satu hal yang tidak pernah berubah:
                setiap donut tetap dibuat segar setiap hari.
              </p>
            </div>
          </div>

          <div
            className="relative my-16 overflow-hidden lg:my-24"
            data-reveal="r4"
            style={reveal("r4", 60)}
          >
            <span
              className="pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 select-none font-black text-[#efcf5a]/30"
              style={{ fontSize: "clamp(10rem, 35vw, 28rem)", lineHeight: 1 }}
              aria-hidden
            >
              ✦
            </span>
            <blockquote
              className="relative z-10 max-w-4xl"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              <p className="text-[1.6rem] font-black italic leading-[1.25] text-[#1a0c04] sm:text-[2.2rem] lg:text-[3rem]">
                &ldquo;Kami tidak menjual donut.
                <br />
                Kami menjual{" "}
                <span className="not-italic text-[#c87c1a]">
                  kebahagiaan
                </span>{" "}
                yang bisa digenggam.&rdquo;
              </p>
              <footer className="mt-6 flex items-center gap-4">
                <div className="h-px w-10 bg-[#c87c1a]/40" />
                <cite className="text-sm font-semibold not-italic uppercase tracking-[0.2em] text-[#1a0c04]/45">
                  Johnny Andrean, Pendiri J.CO
                </cite>
              </footer>
            </blockquote>
          </div>

          <div
            className="grid grid-cols-1 gap-0 border-t border-[#111111]/10 sm:grid-cols-3"
            data-reveal="r5"
            style={reveal("r5", 80)}
          >
            {[
              {
                num: "200+",
                label: "Gerai di Dunia",
                body: "Dari Sudirman hingga Singapura, dari Kuala Lumpur hingga kota-kota impian lainnya.",
              },
              {
                num: "7",
                label: "Negara",
                body: "J.CO membawa kehangatan rasa Indonesia ke panggung kuliner Asia Tenggara.",
              },
              {
                num: "∞",
                label: "Rasa Cinta",
                body: "Setiap gigitan adalah janji — dibuat segar, disajikan hangat, dinikmati sepenuh hati.",
              },
            ].map((item, i) => (
              <div
                key={item.label}
                className="border-b border-[#111111]/10 px-0 py-10 sm:border-b-0 sm:border-r sm:border-[#111111]/10 sm:px-8 sm:last:border-r-0 sm:first:pl-0"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <p
                  className="mb-1 font-black leading-none text-[#c87c1a]"
                  style={{
                    fontFamily: "'Georgia', serif",
                    fontSize: "clamp(2.8rem, 7vw, 5rem)",
                  }}
                >
                  {item.num}
                </p>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#b5620a]/60">
                  {item.label}
                </p>
                <p className="text-sm leading-relaxed text-[#1a0c04]/50 lg:text-base">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div
            className="mt-16 lg:mt-24"
            data-reveal="r6"
            style={reveal("r6", 60)}
          >
            <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
              <p
                className="max-w-2xl font-black uppercase leading-[1.05] tracking-[-0.02em] text-[#1a0c04]"
                style={{
                  fontFamily: "'Georgia', serif",
                  fontSize: "clamp(2rem, 5.5vw, 4.2rem)",
                }}
              >
                Segar hari ini.
                <br />
                <span className="text-[#1a0c04]/30">Segar esok hari.</span>
                <br />
                <em
                  className="not-italic"
                  style={{ WebkitTextStroke: "1.5px rgba(200,124,26,0.55)", color: "transparent" }}
                >
                  Selalu J.CO.
                </em>
              </p>

              <div className="flex flex-col items-start gap-4 lg:items-end lg:text-right">
                <p className="max-w-xs text-sm leading-relaxed text-[#1a0c04]/50 lg:text-base">
                  Temukan gerai J.CO terdekat dan nikmati
                  kelezatan yang telah menemani jutaan momen spesial
                  keluarga Indonesia.
                </p>
                <a
                  href="#products"
                  onClick={(e) => { e.preventDefault(); scrollToSection("products"); }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1a0c04] px-7 py-3 text-sm font-semibold tracking-wide text-[#efcf5a] transition-all duration-200 hover:bg-[#2e1608]"
                >
                  Jelajahi Menu
                  <span className="text-[#efcf5a]/70">→</span>
                </a>
              </div>
            </div>
          </div>

        </section>

        </div>

        <div className="bg-[#120804] px-6 sm:px-10 lg:px-16">
        <section
          id="products"
          ref={productsRef}
          className="mx-auto w-full max-w-[1360px] py-14 lg:py-32"
        >

          <div className="mb-12 lg:mb-16" data-reveal="pr0" style={reveal("pr0")}>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.36em] text-[#efcf5a]/55 sm:text-xs">
                  — Our Menu
                </p>
                <h2
                  className="text-white"
                  style={{
                    fontFamily: "'Georgia', 'Times New Roman', serif",
                    fontSize: "clamp(3.2rem, 8.5vw, 8rem)",
                    fontWeight: 900,
                    lineHeight: 0.85,
                    letterSpacing: "-0.04em",
                  }}
                >
                  <span className="block">Koleksi</span>
                  <span className="block" style={{ color: "#efcf5a", letterSpacing: "-0.05em" }}>
                    Terbaik
                  </span>
                  <span
                    className="block"
                    style={{
                      color: "transparent",
                      WebkitTextStroke: "1.5px rgba(239,207,90,0.22)",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    Kami.
                  </span>
                </h2>
              </div>
              <div className="max-w-xs lg:pb-4 lg:text-right">
                <p className="text-sm leading-relaxed text-white/40 lg:text-base">
                  Dari donut signature hingga minuman segar — setiap produk J.CO
                  dirancang untuk menghadirkan momen kebahagiaan yang nyata.
                </p>
                <a
                  href="#"
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#efcf5a]/25 px-6 py-2.5 text-sm font-semibold tracking-wide text-[#efcf5a] transition-all duration-200 hover:bg-[#efcf5a] hover:text-[#1a0c04]"
                >
                  Lihat Semua Menu <span>→</span>
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">

            <div
              className="group relative overflow-hidden rounded-[1.75rem] bg-[#1c0a04] sm:col-span-2 lg:col-span-7 lg:row-span-2"
              data-reveal="pr1"
              style={reveal("pr1", 60)}
            >
              <div className="absolute left-5 top-5 z-20">
                <span className="rounded-full bg-[#efcf5a] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#1a0c04]">
                  Paket Spesial
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-[#c87c1a]/06 to-transparent" />
              <div className="relative h-52 sm:h-72 lg:h-[440px]">
                <Image
                  src="/produk/packet.jpg"
                  alt="J.CO Dozen"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1c0a04] via-[#1c0a04]/30 to-transparent" />
              </div>
              <div className="relative z-10 p-6 lg:p-8">
                <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-[#efcf5a]/50">
                  Paket · Dozen
                </p>
                <h3
                  className="text-2xl font-black text-white sm:text-3xl lg:text-[2.4rem]"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  J.CO Dozen
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/45 lg:text-base">
                  12 donut pilihan dalam satu kotak cantik — sempurna untuk berbagi
                  momen manis bersama orang-orang tersayang.
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xl font-black text-[#efcf5a] lg:text-2xl">Rp 220.000</span>
                  <button className="rounded-full border border-[#efcf5a]/30 px-5 py-2 text-xs font-bold uppercase tracking-wide text-[#efcf5a] transition-all duration-200 hover:bg-[#efcf5a] hover:text-[#1a0c04]">
                    Pesan Sekarang
                  </button>
                </div>
              </div>
            </div>

            <div
              className="group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-[#1c0a04] lg:col-span-5"
              data-reveal="pr2"
              style={reveal("pr2", 100)}
            >
              <div className="absolute right-4 top-4 z-20">
                <span className="rounded-full bg-[#c87c1a]/20 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#efcf5a]">
                  Favorit
                </span>
              </div>
              <div className="relative h-44 sm:h-52">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,124,26,0.12)_0%,transparent_70%)]" />
                <Image
                  src="/produk/alcapone.png"
                  alt="Alcapone Donut"
                  fill
                  className="object-contain p-5 transition-transform duration-500 group-hover:scale-110 drop-shadow-[0_16px_28px_rgba(200,124,26,0.35)]"
                />
              </div>
              <div className="flex flex-1 flex-col px-6 pb-6 pt-0 lg:px-7 lg:pb-7">
                <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.28em] text-[#efcf5a]/45">
                  Signature Donut
                </p>
                <h3 className="text-xl font-black text-white" style={{ fontFamily: "'Georgia', serif" }}>
                  Alcapone
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-white/40 sm:text-sm">
                  Glazur gula klasik dengan taburan almond panggang — ikon tak tergantikan sejak 2006.
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-black text-[#efcf5a]">Rp 22.000</span>
                  <button className="rounded-full bg-[#efcf5a]/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#efcf5a] transition-all duration-200 hover:bg-[#efcf5a] hover:text-[#1a0c04]">
                    Pesan
                  </button>
                </div>
              </div>
            </div>

            <div
              className="group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-[#1c0a04] lg:col-span-5"
              data-reveal="pr3"
              style={reveal("pr3", 140)}
            >
              <div className="absolute right-4 top-4 z-20">
                <span className="rounded-full bg-[#efcf5a] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#1a0c04]">
                  Best Seller
                </span>
              </div>
              <div className="relative h-44 sm:h-52">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(141,60,20,0.18)_0%,transparent_70%)]" />
                <Image
                  src="/produk/chocolate.png"
                  alt="Chocolate Drizzle Donut"
                  fill
                  className="object-contain p-5 transition-transform duration-500 group-hover:scale-110 drop-shadow-[0_16px_28px_rgba(80,30,10,0.60)]"
                />
              </div>
              <div className="flex flex-1 flex-col px-6 pb-6 pt-0 lg:px-7 lg:pb-7">
                <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.28em] text-[#efcf5a]/45">
                  Signature Donut
                </p>
                <h3 className="text-xl font-black text-white" style={{ fontFamily: "'Georgia', serif" }}>
                  Chocolate Drizzle
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-white/40 sm:text-sm">
                  Cokelat premium dengan drizzle putih ikonik — kelezatan yang tak pernah gagal memanjakan.
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-black text-[#efcf5a]">Rp 22.000</span>
                  <button className="rounded-full bg-[#efcf5a]/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#efcf5a] transition-all duration-200 hover:bg-[#efcf5a] hover:text-[#1a0c04]">
                    Pesan
                  </button>
                </div>
              </div>
            </div>

            <div
              className="group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-[#1c0a04] lg:col-span-4"
              data-reveal="pr4"
              style={reveal("pr4", 60)}
            >
              <div className="absolute left-4 top-4 z-20">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white/70 backdrop-blur-sm">
                  New
                </span>
              </div>
              <div className="relative h-52 sm:h-60 lg:h-60">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(60,20,10,0.4)_0%,transparent_70%)]" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#1c0a04]/60" />
                <Image
                  src="/produk/choco-forest-frappe.png"
                  alt="Choco Forest Frappe"
                  fill
                  className="object-contain px-6 py-3 transition-transform duration-500 group-hover:scale-[1.06] drop-shadow-[0_20px_40px_rgba(0,0,0,0.60)]"
                />
              </div>
              <div className="flex flex-1 flex-col px-5 pb-6 pt-2 lg:px-6">
                <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.28em] text-[#efcf5a]/45">
                  Frappe · Minuman
                </p>
                <h3 className="text-base font-black text-white sm:text-lg" style={{ fontFamily: "'Georgia', serif" }}>
                  Choco Forest Frappe
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-white/38">
                  Cokelat hitam, ceri, dan es halus — sensasi hutan dalam satu gelas.
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-base font-black text-[#efcf5a]">Rp 45.000</span>
                  <button className="rounded-full bg-[#efcf5a]/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#efcf5a] transition-all duration-200 hover:bg-[#efcf5a] hover:text-[#1a0c04]">
                    Pesan
                  </button>
                </div>
              </div>
            </div>

            <div
              className="group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-[#1c0a04] lg:col-span-4"
              data-reveal="pr5"
              style={reveal("pr5", 100)}
            >
              <div className="relative h-52 sm:h-60 lg:h-60">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,130,30,0.10)_0%,transparent_70%)]" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#1c0a04]/60" />
                <Image
                  src="/produk/iced-jcoccino.png"
                  alt="Iced J'Coccino"
                  fill
                  className="object-contain px-6 py-3 transition-transform duration-500 group-hover:scale-[1.06] drop-shadow-[0_20px_40px_rgba(0,0,0,0.60)]"
                />
              </div>
              <div className="flex flex-1 flex-col px-5 pb-6 pt-2 lg:px-6">
                <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.28em] text-[#efcf5a]/45">
                  Minuman Dingin · Kopi
                </p>
                <h3 className="text-base font-black text-white sm:text-lg" style={{ fontFamily: "'Georgia', serif" }}>
                  Iced J&apos;Coccino
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-white/38">
                  Espresso signature J.CO di atas es — energi sempurna untuk memulai hari.
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-base font-black text-[#efcf5a]">Rp 38.000</span>
                  <button className="rounded-full bg-[#efcf5a]/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#efcf5a] transition-all duration-200 hover:bg-[#efcf5a] hover:text-[#1a0c04]">
                    Pesan
                  </button>
                </div>
              </div>
            </div>

            <div
              className="group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-[#1c0a04] lg:col-span-4"
              data-reveal="pr6"
              style={reveal("pr6", 140)}
            >
              <div className="relative h-52 sm:h-60 lg:h-60">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,130,30,0.10)_0%,transparent_70%)]" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#1c0a04]/60" />
                <Image
                  src="/produk/jcoccino-frappe.png"
                  alt="J'Coccino Frappe"
                  fill
                  className="object-contain px-6 py-3 transition-transform duration-500 group-hover:scale-[1.06] drop-shadow-[0_20px_40px_rgba(0,0,0,0.60)]"
                />
              </div>
              <div className="flex flex-1 flex-col px-5 pb-6 pt-2 lg:px-6">
                <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.28em] text-[#efcf5a]/45">
                  Frappe · Kopi
                </p>
                <h3 className="text-base font-black text-white sm:text-lg" style={{ fontFamily: "'Georgia', serif" }}>
                  J&apos;Coccino Frappe
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-white/38">
                  Kopi creamy blended sempurna — keseimbangan antara intensitas kopi dan kelembutan krim.
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-base font-black text-[#efcf5a]">Rp 45.000</span>
                  <button className="rounded-full bg-[#efcf5a]/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#efcf5a] transition-all duration-200 hover:bg-[#efcf5a] hover:text-[#1a0c04]">
                    Pesan
                  </button>
                </div>
              </div>
            </div>

          </div>

          <div
            className="mt-6 flex flex-col items-center justify-between gap-4 rounded-[1.5rem] border border-[#ffffff06] bg-[#efcf5a]/06 px-7 py-6 sm:flex-row lg:mt-8"
            data-reveal="pr7"
            style={reveal("pr7", 60)}
          >
            <p className="text-center text-sm font-medium text-white/50 sm:text-left sm:text-base">
              Ingin melihat menu lengkap? Temukan lebih dari{" "}
              <span className="font-bold text-[#efcf5a]">50+ pilihan</span>{" "}
              di app J.CO kami.
            </p>
            <a
              href="#"
              className="shrink-0 rounded-full bg-[#efcf5a] px-8 py-3 text-sm font-bold uppercase tracking-[0.12em] text-[#1a0c04] transition-all duration-200 hover:bg-[#f5dc7a]"
            >
              Download App J.CO
            </a>
          </div>

        </section>
        </div>

        <footer id="contact" className="bg-[#0c0502] px-6 sm:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-[1360px]">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#efcf5a]/30 to-transparent" />
          </div>

          <div className="mx-auto w-full max-w-[1360px] py-12 sm:py-16 lg:py-20">

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-8">

              <div className="sm:col-span-2 lg:col-span-1">
                <div className="relative mb-5 h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full border-2 border-[#efcf5a]/30 shadow-[0_0_24px_rgba(239,207,90,0.15)]">
                  <Image
                    src="/logo/me.jpg"
                    alt="J.CO Donuts"
                    fill
                    className="object-cover"
                  />
                </div>

                <p
                  className="mb-6 text-sm leading-[1.75] text-white/45 lg:text-base"
                  style={{ maxWidth: "30ch" }}
                >
                  Dibuat segar setiap hari sejak 2006. Lebih dari sekadar donut —
                  sebuah pengalaman rasa yang selalu ditunggu.
                </p>

                <div className="flex items-center gap-3">
                  {[
                    {
                      label: "Instagram",
                      href: "https://www.instagram.com/apenchu",
                      icon: (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                          <circle cx="12" cy="12" r="4"/>
                          <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
                        </svg>
                      ),
                    },
                    {
                      label: "TikTok",
                      href: "https://www.instagram.com/apenchu",
                      icon: (
                        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9.05a8.18 8.18 0 004.79 1.53V7.14a4.85 4.85 0 01-1.03-.45z"/>
                        </svg>
                      ),
                    },
                    {
                      label: "Twitter / X",
                      href: "https://www.instagram.com/apenchu",
                      icon: (
                        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                      ),
                    },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all duration-200 hover:border-[#efcf5a]/40 hover:bg-[#efcf5a]/10 hover:text-[#efcf5a]"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#efcf5a]/55">
                  Navigasi
                </p>
                <ul className="flex flex-col gap-3">
                  {[
                    { label: "Tentang Kami", id: "about" },
                    { label: "Menu Kami", id: "products" },
                    { label: "Hubungi Kami", id: "contact" },
                    { label: "Order Sekarang", id: null },
                    { label: "Download App", id: null },
                  ].map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.id ? `#${link.id}` : "#"}
                        onClick={link.id ? (e) => { e.preventDefault(); scrollToSection(link.id!); } : undefined}
                        className="text-sm text-white/40 transition-colors duration-150 hover:text-[#efcf5a]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#efcf5a]/55">
                  Hubungi Kami
                </p>
                <ul className="flex flex-col gap-5">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#efcf5a]/08 text-[#efcf5a]/60">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.7 13.5 19.79 19.79 0 01.61 4.9 2 2 0 012.6 2.69h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 10a16 16 0 006 6l.94-.94a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                      </svg>
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/25 mb-0.5">Telepon</p>
                      <a href="tel:+622150900900" className="text-sm text-white/55 transition-colors hover:text-[#efcf5a]">
                        +62 21 5090 0900
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#efcf5a]/08 text-[#efcf5a]/60">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/25 mb-0.5">Email</p>
                      <a href="mailto:cs@jcodonuts.com" className="text-sm text-white/55 transition-colors hover:text-[#efcf5a]">
                        cs@jcodonuts.com
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#efcf5a]/08 text-[#efcf5a]/60">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                        <circle cx="12" cy="12" r="10"/>
                        <polyline points="12 6 12 12 16 14"/>
                      </svg>
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/25 mb-0.5">Jam Operasional</p>
                      <p className="text-sm text-white/55">Senin – Minggu</p>
                      <p className="text-sm text-white/35">09.00 – 22.00 WIB</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div>
                <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#efcf5a]/55">
                  Gerai Utama
                </p>
                <ul className="flex flex-col gap-4">
                  {[
                    {
                      name: "Grand Indonesia",
                      address: "Jl. M.H. Thamrin No.1, Jakarta Pusat",
                      badge: "Flagship",
                    },
                    {
                      name: "Plaza Senayan",
                      address: "Jl. Asia Afrika No.8, Jakarta Selatan",
                      badge: null,
                    },
                    {
                      name: "Summarecon Mall Serpong",
                      address: "Jl. Boulevard Gading Serpong, Tangerang",
                      badge: null,
                    },
                    {
                      name: "Trans Studio Mall Bandung",
                      address: "Jl. Gatot Subroto No.289, Bandung",
                      badge: null,
                    },
                  ].map((loc) => (
                    <li key={loc.name} className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#efcf5a]/40" />
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="text-sm font-semibold text-white/65">{loc.name}</p>
                          {loc.badge && (
                            <span className="rounded-full bg-[#efcf5a]/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.15em] text-[#efcf5a]/70">
                              {loc.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-white/30">{loc.address}</p>
                      </div>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#efcf5a]/55 transition-colors hover:text-[#efcf5a]"
                    >
                      Lihat semua 200+ gerai
                      <span>→</span>
                    </a>
                  </li>
                </ul>
              </div>

            </div>

            <div className="mt-12 border-t border-white/06 pt-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-white/20">
                  © {new Date().getFullYear()} J.CO Donuts &amp; Coffee. All rights reserved.
                </p>
                <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                  {["Kebijakan Privasi", "Syarat & Ketentuan", "FAQ"].map((item) => (
                    <a
                      key={item}
                      href="#"
                      className="text-xs text-white/20 transition-colors hover:text-white/50"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </footer>

      </main>
    </>
  );
}