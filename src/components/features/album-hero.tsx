"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { BookOpen, Clapperboard, SlidersHorizontal } from "lucide-react";
import { Press_Start_2P } from "next/font/google";
import { useCallback, useMemo, useState } from "react";

const pixel = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel-hero",
});

const MENU_GENGAR_ART = "/gengar-menu.png";
const MENU_SHADOW_BALL_ART = "/shadow-ball-menu.png";

const SPRITE_GENGAR =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/94.png";
const SPRITE_GENGAR_SHINY =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/94.png";
const SPRITE_CLEFABLE =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/36.png";
const SPRITE_CLEFABLE_BACK =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/36.png";

const titleLight = { color: "#EF4444", glow: "0 0 14px rgba(250, 204, 21, 0.95), 0 0 28px rgba(250, 204, 21, 0.65), 0 0 48px rgba(234, 179, 8, 0.35)" };
const titleDark = {
  color: "#a78bfa",
  glow: "0 0 18px rgba(147, 51, 234, 0.95), 0 0 32px rgba(168, 85, 247, 0.55), 0 0 52px rgba(239, 68, 68, 0.35), 0 2px 0 rgba(0,0,0,0.6)",
};

const spriteSizes =
  "h-[4.5rem] w-[4.5rem] sm:h-24 sm:w-24 md:h-28 md:w-28 lg:h-32 lg:w-32";

const navItems = [
  { label: "Albüm", Icon: BookOpen },
  { label: "Animasyon", Icon: Clapperboard },
  { label: "Filtre", Icon: SlidersHorizontal },
] as const;

/** Sağ kenar: hafif dalga + dışarıda maske ile duman gibi dağılır */
function softGhostClipPath(steps: number) {
  const pts: string[] = ["0% 0%", "100% 0%"];
  for (let i = 0; i <= steps; i++) {
    const y = `${(i / steps) * 100}%`;
    const wave = Math.sin((i / steps) * Math.PI * 3.2) * 0.9;
    const x = `${Math.min(100, Math.max(97.5, 99 + wave))}%`;
    pts.push(`${x} ${y}`);
  }
  pts.push("0% 100%");
  return `polygon(${pts.join(", ")})`;
}

const ghostPanelMask =
  "linear-gradient(90deg, #000 0%, #000 40%, rgba(0,0,0,0.72) 62%, rgba(0,0,0,0.22) 80%, transparent 100%)";

const ghostlyWisps: {
  w: number;
  h: number;
  left?: string;
  right?: string;
  bottom: string;
  br: string;
  dur: number;
  delay: number;
}[] = [
  { w: 200, h: 120, left: "-5%", bottom: "-8%", br: "45% 55% 40% 60%", dur: 22, delay: 0 },
  { w: 260, h: 140, right: "-8%", bottom: "-12%", br: "60% 40% 55% 45%", dur: 26, delay: 1.2 },
  { w: 180, h: 100, left: "12%", bottom: "-6%", br: "50% 50% 35% 65%", dur: 19, delay: 0.6 },
  { w: 220, h: 130, right: "8%", bottom: "-10%", br: "40% 60% 50% 50%", dur: 24, delay: 2 },
  { w: 160, h: 90, left: "35%", bottom: "-14%", br: "55% 45% 50% 50%", dur: 21, delay: 1.8 },
  { w: 190, h: 110, left: "-3%", bottom: "5%", br: "48% 52% 48% 52%", dur: 20, delay: 0.4 },
  { w: 210, h: 100, right: "-4%", bottom: "8%", br: "52% 48% 52% 48%", dur: 23, delay: 1 },
];

const lightningBolts: {
  left: string;
  top: string;
  w: number;
  rotate: number;
  dur: number;
  delay: number;
}[] = [
  { left: "12%", top: "18%", w: 72, rotate: -18, dur: 0.14, delay: 0 },
  { left: "78%", top: "22%", w: 56, rotate: 22, dur: 0.11, delay: 0.4 },
  { left: "45%", top: "8%", w: 48, rotate: 8, dur: 0.16, delay: 0.8 },
  { left: "88%", top: "55%", w: 64, rotate: -12, dur: 0.12, delay: 1.1 },
  { left: "6%", top: "48%", w: 52, rotate: 35, dur: 0.13, delay: 1.5 },
  { left: "62%", top: "38%", w: 40, rotate: -28, dur: 0.15, delay: 0.2 },
  { left: "28%", top: "62%", w: 58, rotate: 14, dur: 0.1, delay: 2.2 },
  { left: "52%", top: "72%", w: 44, rotate: -8, dur: 0.17, delay: 0.65 },
];

export function AlbumHero() {
  const [darkGengarMode, setDarkGengarMode] = useState(false);

  const toggleDark = useCallback(() => {
    setDarkGengarMode((v) => !v);
  }, []);

  const closeDark = useCallback(() => {
    setDarkGengarMode(false);
  }, []);

  const sidenavClip = useMemo(() => softGhostClipPath(36), []);

  return (
    <section
      className={`${pixel.variable} relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 py-16 sm:px-6`}
    >
      {/* Açık mod: gökyüzü */}
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-linear-to-b from-[#2B6CB0] via-[#4299E1] to-[#90CDF4]"
        initial={false}
        animate={{
          opacity: darkGengarMode ? 0 : 1,
          scale: darkGengarMode ? 1.04 : 1,
        }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Açık mod: grid */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-[-100%] opacity-[0.18]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
        initial={false}
        animate={
          darkGengarMode
            ? { opacity: 0, x: 0, y: 0 }
            : { opacity: 0.18, x: [0, 48], y: [0, 48] }
        }
        transition={
          darkGengarMode
            ? { duration: 0.65, ease: "easeOut" }
            : { opacity: { duration: 0.5 }, x: { repeat: Infinity, duration: 14, ease: "linear" }, y: { repeat: Infinity, duration: 14, ease: "linear" } }
        }
      />

      {/* Açık mod: bulutlar */}
      {[
        { className: "absolute -left-16 top-[12%] h-24 w-40 rounded-full bg-white/85 shadow-[4px_4px_0_rgba(0,0,0,0.08)] sm:h-28 sm:w-52", x: [0, 24, 0], d: 18 },
        { className: "absolute right-[-10%] top-[22%] h-20 w-36 rounded-full bg-white/80 shadow-[3px_3px_0_rgba(0,0,0,0.06)] sm:h-24 sm:w-44", x: [0, -20, 0], d: 22 },
        { className: "absolute bottom-[18%] left-[8%] h-16 w-28 rounded-full bg-white/75 sm:h-20 sm:w-36", x: [0, 16, 0], y: [0, -6, 0], d: 20 },
        { className: "absolute bottom-[10%] right-[5%] h-14 w-24 rounded-full bg-white/70 sm:h-20 sm:w-32", x: [0, -14, 0], d: 16 },
      ].map((c, i) => (
        <motion.div
          key={i}
          aria-hidden
          className={`pointer-events-none ${c.className}`}
          initial={false}
          animate={
            darkGengarMode
              ? { opacity: 0, x: 0, y: 0 }
              : { opacity: 1, x: c.x, y: c.y ?? 0 }
          }
          transition={
            darkGengarMode
              ? { duration: 0.6, ease: "easeOut" }
              : {
                  x: { repeat: Infinity, duration: c.d, ease: "easeInOut" },
                  y: c.y
                    ? { repeat: Infinity, duration: c.d, ease: "easeInOut" }
                    : undefined,
                }
          }
        />
      ))}

      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,rgba(255,255,255,0.35),transparent_55%)]"
        initial={false}
        animate={{ opacity: darkGengarMode ? 0 : 1 }}
        transition={{ duration: 0.65 }}
      />

      {/* Karanlık evren: taban */}
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-linear-to-b from-[#050208] via-[#0f0518] to-[#020104]"
        initial={{ opacity: 0 }}
        animate={{ opacity: darkGengarMode ? 1 : 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Duman / sis wispleri (screen blend) */}
      {ghostlyWisps.map((w, i) => (
        <motion.div
          key={`ghost-wisp-${i}`}
          aria-hidden
          className="pointer-events-none absolute z-[8] mix-blend-screen bg-linear-to-t from-violet-200/25 via-violet-400/20 to-transparent"
          style={{
            width: w.w,
            height: w.h,
            left: w.left,
            right: w.right,
            bottom: w.bottom,
            borderRadius: w.br,
            filter: "blur(28px)",
          }}
          initial={false}
          animate={
            darkGengarMode
              ? {
                  opacity: [0.2, 0.48, 0.28, 0.42, 0.22],
                  y: ["0%", "-18%", "-8%", "-22%", "-5%"],
                  x: ["0%", "4%", "-3%", "6%", "-2%"],
                  scaleX: [1, 1.08, 0.95, 1.05, 1],
                }
              : { opacity: 0, y: "0%", x: "0%", scaleX: 1 }
          }
          transition={
            darkGengarMode
              ? {
                  duration: w.dur,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: w.delay,
                }
              : { duration: 0.45 }
          }
        />
      ))}

      {/* Mor şimşek parıltıları */}
      {lightningBolts.map((b, i) => (
        <motion.div
          key={`bolt-${i}`}
          aria-hidden
          className="pointer-events-none absolute z-[9] h-px origin-left bg-linear-to-r from-transparent via-violet-200/90 to-transparent"
          style={{
            left: b.left,
            top: b.top,
            width: b.w,
            rotate: b.rotate,
          }}
          initial={false}
          animate={
            darkGengarMode
              ? {
                  opacity: [0, 0.92, 0, 0, 0.75, 0, 0, 0.55, 0],
                  scaleX: [0.3, 1.15, 0.4, 1, 0.2, 1, 0.35, 1, 0.25],
                }
              : { opacity: 0, scaleX: 0.2 }
          }
          transition={
            darkGengarMode
              ? {
                  duration: b.dur * 6,
                  repeat: Infinity,
                  ease: "linear",
                  delay: b.delay,
                  times: [0, 0.08, 0.12, 0.25, 0.32, 0.45, 0.55, 0.72, 1],
                }
              : { duration: 0.3 }
          }
        />
      ))}

      {darkGengarMode && (
        <div
          className="pointer-events-none absolute inset-0 z-[42] flex items-center justify-center"
          aria-hidden
        >
          <div className="relative isolate h-[min(80vh,46rem)] w-[min(96vw,38rem)] max-w-[96vw]">
            <div
              className="absolute bottom-[4%] left-1/2 z-0 h-[42%] w-[132%] max-w-[140vw] -translate-x-1/2 rounded-[52%_48%_46%_54%] bg-[radial-gradient(ellipse_62%_58%_at_50%_88%,rgba(0,0,0,0.92)_0%,rgba(48,0,78,0.6)_42%,rgba(109,40,217,0.35)_58%,transparent_76%)] blur-3xl mix-blend-multiply"
              aria-hidden
            />
            <motion.div
              aria-hidden
              className="absolute bottom-0 left-1/2 z-[1] h-[32%] w-[118%] -translate-x-1/2 bg-linear-to-t from-black/80 via-violet-950/65 to-transparent blur-2xl mix-blend-screen"
              animate={{ opacity: [0.5, 0.72, 0.55, 0.68, 0.52] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="absolute inset-0 z-[10] flex items-center justify-center">
              <Image
                src={MENU_GENGAR_ART}
                alt="Gengar"
                width={720}
                height={900}
                unoptimized
                priority={false}
                className="h-auto max-h-[min(74vh,42rem)] w-full max-w-[min(92vw,36rem)] object-contain select-none"
                sizes="(max-width: 768px) 100vw, 520px"
                draggable={false}
              />
            </div>

            <div
              className="pointer-events-none absolute z-[15]"
              style={{
                left: "49.35%",
                top: "min(74%, 28.5rem)",
                width: "clamp(18.5rem, 92vw, 25rem)",
                height: "clamp(18.5rem, 92vw, 25rem)",
                transform: "translate(-50%, -50%)",
              }}
            >
              <motion.div
                className="relative flex h-full w-full items-center justify-center"
                style={{ transformOrigin: "50% 50%" }}
                animate={{ rotate: 360 }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <div className="relative h-full w-full">
                  <Image
                    src={MENU_SHADOW_BALL_ART}
                    alt="Shadow Ball"
                    fill
                    unoptimized
                    className="object-contain"
                    sizes="200px"
                    draggable={false}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      )}

      <AnimatePresence>
        {darkGengarMode && (
          <>
            <motion.button
              type="button"
              aria-label="Karanlık modu kapat"
              className="fixed inset-0 z-40 cursor-default bg-black/55 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={closeDark}
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="dark-gengar-nav-title"
              className="fixed left-0 top-0 z-50 h-full w-[min(19rem,90vw)] overflow-hidden bg-transparent backdrop-blur-[3px]"
              style={{
                clipPath: sidenavClip,
                WebkitMaskImage: ghostPanelMask,
                maskImage: ghostPanelMask,
              }}
              initial={{ x: "-108%" }}
              animate={{ x: 0 }}
              exit={{ x: "-108%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden opacity-[0.12]">
                <motion.div
                  aria-hidden
                  className="absolute -left-1/4 -top-1/4 h-[200%] w-[200%]"
                  style={{
                    background:
                      "conic-gradient(from 120deg, rgba(12,3,24,0.95), rgba(59,7,100,0.75), rgba(24,0,40,0.9), rgba(76,29,149,0.65), rgba(12,3,24,0.95))",
                    filter: "blur(48px)",
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 52, ease: "linear" }}
                />
                <motion.div
                  aria-hidden
                  className="absolute -right-1/4 bottom-0 h-[160%] w-[160%]"
                  style={{
                    background:
                      "conic-gradient(from -40deg, rgba(0,0,0,0.85), rgba(49,0,71,0.8), rgba(88,28,135,0.5), rgba(0,0,0,0.9))",
                    filter: "blur(44px)",
                  }}
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 66, ease: "linear" }}
                />
              </div>

              <div className="relative z-20 flex h-full flex-col px-5 pb-10 pt-6">
                <div className="pointer-events-auto px-1 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
                  <p
                    id="dark-gengar-nav-title"
                    className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-violet-200/70"
                  >
                    Gölge menü
                  </p>
                </div>

                <nav className="pointer-events-auto relative z-20 mt-8 flex min-h-0 flex-1 flex-col">
                  {navItems.map(({ label, Icon }) => (
                    <div key={label} className="relative py-3">
                      <motion.button
                        type="button"
                        className="relative z-20 flex w-full items-center gap-3 py-2 pl-1 text-left font-sans text-sm text-violet-50 drop-shadow-[0_2px_14px_rgba(0,0,0,0.92)]"
                        whileHover={{ x: 2 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 28,
                        }}
                      >
                        <span
                          className="flex size-9 shrink-0 items-center justify-center bg-violet-950/40 ring-1 ring-violet-500/25 backdrop-blur-sm"
                          style={{
                            filter:
                              "drop-shadow(0 0 6px rgba(239,68,68,0.55)) drop-shadow(0 0 10px rgba(139,92,246,0.6))",
                          }}
                        >
                          <Icon
                            className="size-[1.15rem] text-violet-100"
                            strokeWidth={2}
                            aria-hidden
                          />
                        </span>
                        <span className="tracking-wide">{label}</span>
                      </motion.button>
                    </div>
                  ))}
                </nav>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="relative z-[45] flex flex-col items-center gap-6 text-center">
        <div className="relative z-[45] flex flex-nowrap items-center justify-center gap-2 sm:gap-4 md:gap-6">
          <motion.div
            className={`relative z-[60] shrink-0 cursor-pointer ${spriteSizes}`}
            initial="rest"
            whileHover="hover"
            variants={{
              rest: { x: 0, opacity: 1 },
              hover: {
                x: [0, -7, 7, -6, 6, -4, 4, -3, 3, 0],
                opacity: 0.78,
                transition: {
                  x: { duration: 0.42, ease: "easeInOut" },
                  opacity: { duration: 0.18 },
                },
              },
            }}
            onClick={(e) => {
              e.stopPropagation();
              toggleDark();
            }}
          >
            <AnimatePresence>
              {darkGengarMode && (
                <>
                  <motion.div
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/40 blur-xl"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{
                      opacity: [0.38, 0.68, 0.42, 0.62, 0.4],
                      scale: [0.94, 1.1, 0.98, 1.06, 0.96],
                    }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.div
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[200%] w-[200%] -translate-x-1/2 -translate-y-1/2 rounded-[45%] bg-[radial-gradient(circle_at_50%_50%,rgba(30,0,48,0.75)_0%,rgba(88,28,135,0.35)_45%,transparent_70%)] blur-2xl"
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: [0.28, 0.52, 0.32, 0.48, 0.3],
                      rotate: [0, 180, 360],
                      scale: [1.02, 0.9, 1.04, 0.95, 1],
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 5.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.div
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[125%] w-[125%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-300/35 shadow-[0_0_20px_rgba(167,139,250,0.45)]"
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: [0.15, 0.42, 0.2, 0.38, 0.18],
                      rotate: [0, -360],
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      opacity: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
                      rotate: { repeat: Infinity, duration: 18, ease: "linear" },
                    }}
                  />
                </>
              )}
            </AnimatePresence>
            <Image
              src={darkGengarMode ? SPRITE_GENGAR_SHINY : SPRITE_GENGAR}
              alt="Gengar"
              width={96}
              height={96}
              unoptimized
              className={`${spriteSizes} object-contain [image-rendering:pixelated] drop-shadow-[0_4px_0_rgba(0,0,0,0.35)] ${darkGengarMode ? "brightness-110 contrast-110 saturate-110" : ""}`}
              sizes="(max-width: 768px) 72px, 128px"
            />
            <AnimatePresence>
              {darkGengarMode && (
                <>
                  <motion.span
                    aria-hidden
                    className="pointer-events-none absolute left-[28%] top-[32%] h-2 w-2 rounded-full bg-red-500 sm:h-2.5 sm:w-2.5"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{
                      opacity: [0.85, 1, 0.85],
                      scale: [1, 1.15, 1],
                      boxShadow: [
                        "0 0 8px 2px rgba(239,68,68,0.9), 0 0 14px 4px rgba(168,85,247,0.6)",
                        "0 0 12px 3px rgba(239,68,68,1), 0 0 20px 6px rgba(147,51,234,0.75)",
                        "0 0 8px 2px rgba(239,68,68,0.9), 0 0 14px 4px rgba(168,85,247,0.6)",
                      ],
                    }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.span
                    aria-hidden
                    className="pointer-events-none absolute right-[26%] top-[32%] h-2 w-2 rounded-full bg-red-500 sm:h-2.5 sm:w-2.5"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{
                      opacity: [0.85, 1, 0.85],
                      scale: [1, 1.15, 1],
                      boxShadow: [
                        "0 0 8px 2px rgba(239,68,68,0.9), 0 0 14px 4px rgba(168,85,247,0.6)",
                        "0 0 12px 3px rgba(239,68,68,1), 0 0 20px 6px rgba(147,51,234,0.75)",
                        "0 0 8px 2px rgba(239,68,68,0.9), 0 0 14px 4px rgba(168,85,247,0.6)",
                      ],
                    }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: 0.12 }}
                  />
                </>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.h1
            className={`${pixel.className} relative z-[55] max-w-[min(100%,22rem)] shrink text-balance text-[clamp(1rem,4vw,2.1rem)] leading-tight sm:max-w-md md:max-w-xl`}
            initial={{ scale: 0.12, opacity: 0, rotate: -18 }}
            animate={{
              scale: 1,
              opacity: darkGengarMode ? 0.04 : 1,
              rotate: 0,
              color: darkGengarMode ? titleDark.color : titleLight.color,
              textShadow: darkGengarMode ? "none" : titleLight.glow,
            }}
            transition={{
              type: "spring",
              stiffness: 520,
              damping: 22,
              mass: 0.55,
              opacity: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
              color: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
              textShadow: { duration: 0.65 },
            }}
          >
            Dijital Albüm
          </motion.h1>

          <motion.div
            className={`relative shrink-0 cursor-pointer rounded-full ${spriteSizes} shadow-none transition-shadow duration-200 hover:shadow-[0_0_22px_rgba(253,224,71,0.95),0_0_40px_rgba(250,204,21,0.55)]`}
            initial="rest"
            whileHover="hover"
            variants={{
              rest: { rotate: 0 },
              hover: {
                rotate: [0, 18, -12, 22, -8, 0],
                transition: {
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
            animate={
              darkGengarMode
                ? { opacity: 0.35, scale: 0.72, x: 10, filter: "grayscale(0.25)" }
                : { opacity: 1, scale: 1, x: 0, filter: "grayscale(0)" }
            }
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={darkGengarMode ? SPRITE_CLEFABLE_BACK : SPRITE_CLEFABLE}
              alt="Clefable"
              width={96}
              height={96}
              unoptimized
              className={`${spriteSizes} object-contain [image-rendering:pixelated] drop-shadow-[0_4px_0_rgba(0,0,0,0.25)]`}
              sizes="(max-width: 768px) 72px, 128px"
            />
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{
            opacity: darkGengarMode ? 0.04 : 1,
            y: 0,
            color: darkGengarMode ? "rgba(216, 180, 254, 0.92)" : "#0C2D48",
            textShadow: darkGengarMode ? "none" : "0 1px 0 rgba(255,255,255,0.5)",
          }}
          transition={{
            delay: 0.55,
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
            opacity: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
            color: { duration: 0.5 },
            textShadow: { duration: 0.5 },
          }}
          className="relative z-[45] max-w-md text-pretty text-sm font-semibold sm:text-base"
        >
          Albümünü topla — her kare bir macera!
        </motion.p>
      </div>
    </section>
  );
}
