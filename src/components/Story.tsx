import { motion } from "framer-motion";
import storyImg from "@assets/674538173_18103275604998052_230708056859286823_n_1782470634486.jpg";
import chaiImg from "@assets/684117267_18104006782998052_4805725932606373254_n_1782470627596.jpg";

export function Story() {
  return (
    <section id="story" className="py-20 md:py-32 bg-zinc-950 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="relative"
          >
            <img
              src={chaiImg}
              alt="Magpie Ambassador"
              className="w-full rounded-xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:-right-8 w-36 sm:w-48 hidden sm:block">
              <img
                src={storyImg}
                alt="Gujrat's Favorite"
                className="rounded-lg shadow-xl border-4 border-zinc-950"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 sm:space-y-8"
          >
            <div>
              <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase">Est. 2020</span>
              <h2 className="text-4xl sm:text-5xl font-black mt-2 leading-tight">
                SINCE 2020. <br />
                <span className="text-primary italic">STILL HERE.</span>
              </h2>
            </div>

            <div className="space-y-4 text-muted-foreground text-base sm:text-lg leading-relaxed">
              <p>
                We didn't just build a café. We built a home for the late-night thinkers, the early-morning hustlers, and everyone in between.
              </p>
              <p>
                In Gujrat, chai isn't just a drink — it's an institution. Our parathas? An act of love. Gritty, warm, and unapologetically bold. Mirpur Se Gujrat — Aapka apna adda.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 sm:pt-8 border-t border-white/10">
              {[
                { value: "5+", label: "Years of Legacy" },
                { value: "100k+", label: "Cups Served" },
                { value: "30+", label: "Paratha Varieties" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl sm:text-3xl font-black text-primary">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
