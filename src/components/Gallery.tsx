import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import img1 from "@assets/674538173_18103275604998052_230708056859286823_n_1782470634486.jpg";
import img2 from "@assets/486358390_1111914057619072_5251299131694516677_n_1782470600436.jpg";
import img3 from "@assets/715450443_18107080111998052_1216004009252987619_n_1782470666833.jpg";
import img4 from "@assets/684117267_18104006782998052_4805725932606373254_n_1782470627596.jpg";
import img5 from "@assets/487209363_1119455473531597_6233644685761539377_n_1782470607284.jpg";
import img6 from "@assets/486153186_1111914034285741_8309347970582274801_n_1782470620464.jpg";
import img7 from "@assets/722768606_18110959072814843_4570629394905233945_n_1782472673145.jpg";
import img8 from "@assets/679882312_1452058753604599_4282365825813218273_n_1782470641344.png";

const images = [img1, img2, img3, img4, img5, img6, img7, img8];

const captions = [
  "The Magpie Vibe",
  "The Late Night Crowd",
  "Gujrat Nights",
  "Brand Ambassador",
  "Regulars Only",
  "Chai Time",
  "Arabic Paratha",
  "Garma Garam",
];

export function Gallery() {
  const [emblaRef] = useEmblaCarousel({
    loop: true,
    dragFree: true,
    align: "start",
    containScroll: false,
  });

  return (
    <section className="py-16 sm:py-24 bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 mb-8 sm:mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3"
        >
          <div>
            <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase">Our Moments</span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-white tracking-tighter mt-1">
              THE MAGPIE DIARIES
            </h2>
          </div>
          <p className="text-zinc-500 text-sm">← Drag or swipe to explore →</p>
        </motion.div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-3 sm:gap-4 px-4 sm:px-6">
          {images.map((src, index) => (
            <div
              key={index}
              className="flex-[0_0_72%] xs:flex-[0_0_60%] sm:flex-[0_0_42%] md:flex-[0_0_32%] lg:flex-[0_0_24%] min-w-0 shrink-0"
            >
              <div className="aspect-[4/5] rounded-xl overflow-hidden relative group cursor-grab active:cursor-grabbing">
                <img
                  src={src}
                  alt={captions[index]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none pointer-events-none"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">{captions[index]}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
