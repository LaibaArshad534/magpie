import { motion } from "framer-motion";
import promoImg from "@assets/486153186_1111914034285741_8309347970582274801_n_1782470620464.jpg";

export function Combos() {
  return (
    <section className="py-16 sm:py-24 md:py-32 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5 sm:space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
              Magpie Specials
            </h2>
            <p className="text-base sm:text-lg md:text-xl font-medium opacity-90 leading-relaxed">
              The ultimate combinations that hit the spot every single time. Perfect for sharing, or keeping all to yourself.
            </p>
            <ul className="space-y-3 sm:space-y-4 pt-4 border-t border-primary-foreground/20">
              {[
                { name: "Classic Chai + Plain Paratha", tag: "The OG" },
                { name: "Doodh Patti + Cheese Paratha", tag: "Crowd Favorite" },
                { name: "Karak Chai + Aloo Paratha", tag: "Comfort Pick" },
              ].map((item) => (
                <li key={item.name} className="flex flex-wrap justify-between items-center gap-2 text-sm sm:text-base lg:text-lg font-bold">
                  <span>{item.name}</span>
                  <span className="opacity-75 text-sm">{item.tag}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mt-4 lg:mt-0"
          >
            <img
              src={promoImg}
              alt="Chai and Paratha Combo"
              className="rounded-full shadow-2xl border-8 border-primary-foreground/10 w-full max-w-[280px] sm:max-w-sm md:max-w-md"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
