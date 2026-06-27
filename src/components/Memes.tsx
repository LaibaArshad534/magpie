import { motion } from "framer-motion";
import pizzaMeme from "@assets/487828829_1119836923493452_8917862601657335673_n_1782470613862.jpg";
import coffeeMeme from "@assets/487871032_1119837010160110_7833988961424020873_n_1782470649438.jpg";

export function Memes() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-primary italic font-serif">VIBE CHECK</h2>
          <p className="text-zinc-500 text-sm mt-2">We know what you're thinking.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, rotate: -3 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.04, rotate: 1.5 }}
            className="rounded-xl overflow-hidden shadow-2xl border-4 border-zinc-800 bg-white"
          >
            <img src={pizzaMeme} alt="Paratha over Pizza" className="w-full h-auto object-cover" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, rotate: 3 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.04, rotate: -1.5 }}
            className="rounded-xl overflow-hidden shadow-2xl border-4 border-zinc-800 bg-white"
          >
            <img src={coffeeMeme} alt="Tea over Iced Coffee" className="w-full h-auto object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
