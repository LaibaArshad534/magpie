import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Story } from "@/components/Story";
import { Menu } from "@/components/Menu";
import { Combos } from "@/components/Combos";
import { Memes } from "@/components/Memes";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Menu />
        <Combos />
        <Memes />
        <Gallery />
        <Contact />
      </main>
      <footer className="bg-zinc-950 border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="grid sm:grid-cols-3 gap-8 sm:gap-6 mb-10">
            <div>
              <div className="text-primary font-black text-xl tracking-tighter mb-3">MAGPIE CAFÉ</div>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Garma garam Chai aur zabardast Parathas. Aapka apna adda since 2020.
              </p>
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">Quick Links</div>
              <ul className="space-y-2">
                {[
                  { label: "Our Story", href: "#story" },
                  { label: "Menu", href: "#menu" },
                  { label: "Location", href: "#contact" },
                ].map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      onClick={(e) => {
                        e.preventDefault();
                        document.querySelector(l.href)?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="text-zinc-400 hover:text-primary transition-colors text-sm"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">Visit Us</div>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Bhimber Road, Near Airport Chowk<br />
                Gujrat, Punjab, Pakistan
              </p>
              <a href="tel:+923066027027" className="text-primary font-bold text-sm mt-2 block hover:underline">
                0306 6027027
              </a>
              <div className="flex gap-3 mt-4">
                {[
                  { label: "FB", url: "https://web.facebook.com/MagpieCafePK" },
                  { label: "IG", url: "https://instagram.com/magpiecafegujrat" },
                  { label: "TT", url: "https://tiktok.com/@magpiecafegujrat" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-xs font-black text-zinc-400 hover:border-primary hover:text-primary transition-all"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-zinc-600">
            <p>© 2020 – {new Date().getFullYear()} Magpie Café. All rights reserved.</p>
            <p>Bhimber Road, Near Airport Chowk, Gujrat | 0306 6027027</p>
          </div>
        </div>
      </footer>
    </div>
  );
}


