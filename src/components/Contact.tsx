import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const HOURS = { open: { h: 7, m: 30 }, close: { h: 23, m: 30 } };
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const SCHEDULE = DAYS.slice(1).concat("Sunday").map((day) => ({ day, time: "07:30 – 23:30" }));

function useOpenStatus() {
  const [status, setStatus] = useState({ open: false, label: "Checking...", nextChange: "" });

  useEffect(() => {
    function compute() {
      const now = new Date();
      const total = now.getHours() * 60 + now.getMinutes();
      const openMins = HOURS.open.h * 60 + HOURS.open.m;
      const closeMins = HOURS.close.h * 60 + HOURS.close.m;
      const isOpen = total >= openMins && total < closeMins;
      let nextChange = "";
      if (isOpen) {
        const left = closeMins - total;
        nextChange = `Closes in ${Math.floor(left / 60) > 0 ? `${Math.floor(left / 60)}h ` : ""}${left % 60}m`;
      } else {
        const toOpen = total < openMins ? openMins - total : 24 * 60 - total + openMins;
        nextChange = `Opens in ${Math.floor(toOpen / 60) > 0 ? `${Math.floor(toOpen / 60)}h ` : ""}${toOpen % 60}m`;
      }
      setStatus({ open: isOpen, label: isOpen ? "Open Now" : "Closed", nextChange });
    }
    compute();
    const id = setInterval(compute, 60_000);
    return () => clearInterval(id);
  }, []);

  return status;
}

const todayName = DAYS[new Date().getDay()];

const socials = [
  { name: "Facebook", handle: "@MagpieCafePK", url: "https://web.facebook.com/MagpieCafePK", icon: "FB" },
  { name: "Instagram", handle: "@magpiecafegujrat", url: "https://instagram.com/magpiecafegujrat", icon: "IG" },
  { name: "TikTok", handle: "@magpiecafegujrat", url: "https://tiktok.com/@magpiecafegujrat", icon: "TT" },
];

export function Contact() {
  const { open, label, nextChange } = useOpenStatus();

  return (
    <section id="contact" className="py-16 sm:py-24 bg-black border-t border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(34,255,136,0.04)_0%,transparent_60%)]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase">Aapka Apna Adda</span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tighter mt-2 mb-3">FIND US IN GUJRAT</h2>
          <p className="text-zinc-400 text-sm sm:text-base">Bhimber Road, Near Airport Chowk, Gujrat, Pakistan</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8">

          {/* Hours + Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-5"
          >
            {/* Open status + schedule */}
            <div className="bg-zinc-900 border border-white/10 rounded-2xl p-4 sm:p-6">
              <div className="flex items-start justify-between mb-4 sm:mb-5 gap-3">
                <div>
                  <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">Status</div>
                  <div className="flex items-center gap-2">
                    <motion.div
                      className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full shrink-0 ${open ? "bg-primary" : "bg-red-500"}`}
                      animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <span className={`text-lg sm:text-xl font-black ${open ? "text-primary" : "text-red-400"}`}>{label}</span>
                  </div>
                  <div className="text-zinc-500 text-xs sm:text-sm mt-1">{nextChange}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">Today</div>
                  <div className="text-white font-bold text-sm sm:text-base">{todayName}</div>
                  <div className="text-primary font-black text-base sm:text-lg">07:30 – 23:30</div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 space-y-1.5">
                {SCHEDULE.map((s) => (
                  <div
                    key={s.day}
                    className={`flex justify-between items-center py-1 sm:py-1.5 px-2 sm:px-3 rounded-lg ${
                      s.day === todayName ? "bg-primary/10 border border-primary/20" : ""
                    }`}
                  >
                    <span className={`text-xs sm:text-sm font-medium ${s.day === todayName ? "text-white font-bold" : "text-zinc-400"}`}>
                      {s.day}
                      {s.day === todayName && <span className="ml-2 text-[10px] sm:text-xs text-primary font-bold">Today</span>}
                    </span>
                    <span className={`text-xs sm:text-sm font-bold ${s.day === todayName ? "text-primary" : "text-zinc-400"}`}>
                      {s.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Phone / Email / Social */}
            <div className="bg-zinc-900 border border-white/10 rounded-2xl p-4 sm:p-6 space-y-4">
              <div>
                <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">Call Us</div>
                <a href="tel:+923066027027" className="text-2xl sm:text-3xl font-black text-primary hover:text-primary/80 transition-colors block">
                  0306 6027027
                </a>
                <a href="tel:+925337270274" className="text-base sm:text-lg font-bold text-zinc-400 hover:text-white transition-colors">
                  0533 727027
                </a>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">Email</div>
                <a href="mailto:magpiecafegujrat@gmail.com" className="text-white hover:text-primary transition-colors text-xs sm:text-sm break-all">
                  magpiecafegujrat@gmail.com
                </a>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-3">Follow Us</div>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 sm:gap-2 bg-zinc-800 border border-white/10 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 hover:border-primary/50 hover:text-primary transition-all duration-200"
                    >
                      <span className="text-primary text-[10px] sm:text-xs font-black">{s.icon}</span>
                      <span className="text-zinc-300 text-[10px] sm:text-xs">{s.handle}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map + address */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-5"
          >
            <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 shadow-2xl">
              <iframe
                title="Magpie Café Gujrat Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3393.7!2d74.0856!3d32.5721!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391f290000000001%3A0x1!2sBhimber+Rd%2C+Near+Airport+Chowk%2C+Gujrat%2C+Pakistan!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s"
                width="100%"
                height="300"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="bg-zinc-900 border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2 sm:mb-3">Address</div>
              <p className="text-white text-base sm:text-lg font-bold leading-snug">
                Bhimber Road, Near Airport Chowk,<br />
                Gujrat, Punjab, Pakistan
              </p>
              <a
                href="https://maps.google.com/?q=Bhimber+Road+Airport+Chowk+Gujrat+Pakistan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-3 sm:mt-4 text-primary text-xs sm:text-sm font-bold hover:underline"
              >
                <span>Open in Google Maps</span>
                <span>&#8599;</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center pt-10 sm:pt-12 border-t border-white/10"
        >
          <p className="text-xl sm:text-3xl md:text-4xl font-black italic text-zinc-600 mb-2">
            "Garma garam Chai aur zabardast Parathas!"
          </p>
          <p className="text-zinc-700 text-sm sm:text-lg">Mirpur Se Gujrat — Aapka apna adda.</p>
        </motion.div>
      </div>
    </section>
  );
}
