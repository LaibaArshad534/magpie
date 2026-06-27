import { HeroScene } from "./ThreeCanvas";
import { motion, useScroll, useTransform } from "framer-motion";
import heroImg from "@assets/679882312_1452058753604599_4282365825813218273_n_1782470641344.png";
import arabicParatha from "@assets/722768606_18110959072814843_4570629394905233945_n_1782472673145.jpg";
import { useRef } from "react";

const stats = [
  { label: "Est.", value: "2020" },
  { label: "Location", value: "Gujrat" },
  { label: "Days Open", value: "7/7" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center pt-16 sm:pt-20 pb-10 overflow-hidden bg-background">
      <HeroScene />

      <motion.div style={{ y, opacity }} className="container relative z-10 mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* Text side */}
          <div className="space-y-5 sm:space-y-7">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <motion.span
                className="inline-block text-primary text-xs sm:text-sm font-bold tracking-[0.25em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4 border border-primary/30 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Garma Garam — Since 2020
              </motion.span>

              <h1 className="text-[2.6rem] leading-[0.88] xs:text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl font-black tracking-tighter uppercase">
                <motion.span className="block text-white" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
                  GUJRAT'S
                </motion.span>
                <motion.span className="block text-primary" style={{ fontStyle: "italic", WebkitTextStroke: "1px #22ff88" }} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42, duration: 0.6 }}>
                  FAVORITE
                </motion.span>
                <motion.span className="block text-white" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.54, duration: 0.6 }}>
                  CHAI &amp;
                </motion.span>
                <motion.span className="block" style={{ WebkitTextStroke: "2px white", color: "transparent" }} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.66, duration: 0.6 }}>
                  PARATHA
                </motion.span>
              </h1>
            </motion.div>

            <motion.p
              className="text-sm sm:text-base lg:text-lg text-zinc-400 max-w-sm sm:max-w-md leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
            >
              Garma garam Chai aur zabardast Parathas! Mirpur Se Gujrat — Aapka apna adda.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
            >
              <a
                href="#menu"
                onClick={(e) => { e.preventDefault(); document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" }); }}
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 sm:px-8 py-3 text-xs sm:text-sm font-bold text-black tracking-wider uppercase shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all duration-300"
              >
                View Full Menu
              </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 sm:px-8 py-3 text-xs sm:text-sm font-bold tracking-wider uppercase hover:border-primary/60 hover:text-primary transition-all duration-300"
              >
                Find Us
              </a>
            </motion.div>

            <motion.div
              className="flex gap-6 sm:gap-8 pt-4 border-t border-white/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-xl sm:text-2xl font-black text-primary">{s.value}</div>
                  <div className="text-[10px] sm:text-xs text-zinc-500 uppercase tracking-widest">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Image side */}
          <div className="relative mt-4 lg:mt-0">
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <motion.div
                className="absolute -inset-3 sm:-inset-4 bg-primary/15 rounded-3xl blur-2xl"
                animate={{ opacity: [0.4, 0.8, 0.4], scale: [0.95, 1.05, 0.95] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 shadow-2xl">
                <img
                  src={heroImg}
                  alt="Magpie Café Steaming Paratha"
                  className="w-full object-cover max-h-[300px] sm:max-h-[420px] lg:max-h-[520px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <motion.div
                  className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 }}
                >
                  <div>
                    <div className="text-[10px] sm:text-xs text-primary font-bold uppercase tracking-widest mb-0.5">Now Serving</div>
                    <div className="text-white text-lg sm:text-2xl font-black">Hot &amp; Fresh</div>
                  </div>
                  <motion.div
                    className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-primary"
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Floating card — only visible on sm+ */}
            <motion.div
              className="hidden sm:block absolute -bottom-5 -right-4 md:-bottom-6 md:-right-6 w-36 md:w-44 overflow-hidden rounded-xl border border-white/10 shadow-xl"
              initial={{ opacity: 0, scale: 0.7, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
            >
              <img src={arabicParatha} alt="Arabic Paratha" className="w-full h-24 md:h-32 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-2 sm:p-3">
                <span className="text-[9px] sm:text-xs font-bold text-primary uppercase tracking-wider">Arabic Paratha</span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-[10px] sm:text-xs text-zinc-500 uppercase tracking-widest">Scroll</span>
        <motion.div
          className="w-px h-8 sm:h-10 bg-gradient-to-b from-primary to-transparent"
          animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
