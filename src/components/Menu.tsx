import { motion } from "framer-motion";
import { useState } from "react";
import menuChaiCoffee from "@assets/700129827_122104043715300326_5243221995579782104_n_1782472685275.jpg";
import menuParatha from "@assets/700235849_122104043739300326_6408084914706122817_n_1782472695042.jpg";
import menuJuicesDrinks from "@assets/700761928_122104043721300326_2123579146540636787_n_1782472705046.jpg";
import arabicParatha from "@assets/722768606_18110959072814843_4570629394905233945_n_1782472673145.jpg";
import parathaSteam from "@assets/679882312_1452058753604599_4282365825813218273_n_1782470641344.png";
import parathaChai from "@assets/486153186_1111914034285741_8309347970582274801_n_1782470620464.jpg";

const categories = [
  { id: "parathas", label: "Parathas" },
  { id: "chai", label: "Chai & Coffee" },
  { id: "drinks", label: "Juices & Drinks" },
];

const menuItems = {
  parathas: [
    { name: "Laccha Paratha", price: 120, tag: "" },
    { name: "Anda Paratha", price: 190, tag: "" },
    { name: "Aloo Cheese Paratha", price: 340, tag: "Favorite" },
    { name: "Chicken Paratha", price: 480, tag: "Favorite" },
    { name: "Cheese Paratha", price: 580, tag: "" },
    { name: "Pizza Paratha", price: 720, tag: "Hot Selling" },
    { name: "Fajita Paratha", price: 590, tag: "Hot Selling" },
    { name: "Arabic Paratha", price: 670, tag: "Hot Selling" },
    { name: "BBQ Paratha", price: 520, tag: "" },
    { name: "Nutella Paratha", price: 550, tag: "Sweet" },
    { name: "Beef Cheese Paratha", price: 690, tag: "" },
    { name: "Seekh Kabab Paratha", price: 480, tag: "" },
  ],
  chai: [
    { name: "Kashmiri Chai", price: 290, tag: "Special" },
    { name: "Malai Chai", price: 240, tag: "" },
    { name: "Golden Karak", price: 210, tag: "" },
    { name: "Matka Chai", price: 290, tag: "Special" },
    { name: "Magpie Special Chai", price: 290, tag: "Special" },
    { name: "Adrak Chai", price: 230, tag: "" },
    { name: "Hot Creamy Coffee", price: 290, tag: "" },
    { name: "Chocolate Coffee", price: 360, tag: "" },
    { name: "Dhoodh Qehwa", price: 270, tag: "" },
    { name: "Green Tea", price: 130, tag: "" },
    { name: "French Toast", price: 260, tag: "" },
    { name: "Nutella French Toast", price: 370, tag: "" },
  ],
  drinks: [
    { name: "Apple Juice", price: 400, tag: "Fresh" },
    { name: "Mango Shake", price: 350, tag: "Fresh" },
    { name: "Ice Shake", price: 550, tag: "Cold" },
    { name: "Mojito", price: 300, tag: "" },
    { name: "Special Cold Coffee", price: 600, tag: "Special" },
    { name: "KitKat Special Shake", price: 650, tag: "Special" },
    { name: "Pina Colada", price: 400, tag: "" },
    { name: "Ice Cream (Double Scoop)", price: 300, tag: "" },
    { name: "Sundae", price: 280, tag: "" },
    { name: "Waffle", price: 150, tag: "" },
    { name: "Oreo Shake", price: 650, tag: "" },
    { name: "Banana Shake", price: 350, tag: "" },
  ],
};

const deals = [
  { name: "NASHTA", price: 500, items: ["Lachha Paratha", "Magpie Special Channy", "Chai"] },
  { name: "STUDENT DEAL", price: 620, items: ["2x Aloo Parathas", "2x Chai"] },
  { name: "GEN Z DEAL", price: 1280, items: ["Pizza Paratha", "Nutella Paratha", "2x Regular Drink"] },
  { name: "NEWLY WED", price: 1100, items: ["Fajita Paratha", "Seekh Kabab Roll", "Nutella Paratha", "2x Chai"] },
];

export function Menu() {
  const [activeTab, setActiveTab] = useState("parathas");

  return (
    <section id="menu" className="py-16 sm:py-24 bg-zinc-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,255,136,0.05)_0%,transparent_60%)]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase">Our Offerings</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mt-2 mb-3">THE MENU</h2>
          <p className="text-zinc-400 text-sm sm:text-lg">Serious about chai. Passionate about paratha.</p>
        </motion.div>

        {/* Category feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-20">
          {[
            { img: arabicParatha, label: "Parathas", desc: "30+ varieties — from Laccha to Arabic to Pizza" },
            { img: parathaChai, label: "Chai Shai", desc: "Kashmiri, Matka, Golden Karak & more" },
            { img: parathaSteam, label: "Rolls & Sides", desc: "Seekh Kabab, BBQ Roll & special dips" },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={card.img}
                  alt={card.label}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <div className="text-primary text-xs font-bold uppercase tracking-widest mb-0.5">Magpie Special</div>
                <h3 className="text-xl sm:text-2xl font-black text-white">{card.label}</h3>
                <p className="text-zinc-400 text-xs sm:text-sm mt-1">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full menu image cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-20"
        >
          <h3 className="text-2xl sm:text-3xl font-black text-center mb-5 sm:mb-6">FULL MENU CARDS</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {[
              { img: menuChaiCoffee, label: "Chai, Coffee & Deals" },
              { img: menuParatha, label: "Parathas & Rolls" },
              { img: menuJuicesDrinks, label: "Juices, Drinks & Ice Cream" },
            ].map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="overflow-hidden rounded-xl border border-white/10 cursor-pointer group"
              >
                <img
                  src={m.img}
                  alt={m.label}
                  className="w-full object-contain bg-zinc-900 group-hover:opacity-95 transition-opacity"
                />
                <div className="p-2.5 sm:p-3 bg-zinc-900 text-center">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{m.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tab menu browser */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl sm:text-3xl font-black text-center mb-2">ORDER BY ITEM</h3>
          <p className="text-zinc-500 text-center text-xs sm:text-sm mb-6 sm:mb-8">Prices in PKR — Packaging charges apply</p>

          <div className="flex justify-center gap-2 mb-7 sm:mb-10 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === cat.id
                    ? "bg-primary text-black shadow-lg shadow-primary/30"
                    : "border border-white/20 text-zinc-400 hover:border-primary/50 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3"
          >
            {menuItems[activeTab as keyof typeof menuItems].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center justify-between bg-zinc-900 border border-white/5 rounded-xl px-3 sm:px-4 py-3 hover:border-primary/30 hover:bg-zinc-800/80 transition-all duration-200"
              >
                <div className="flex-1 mr-2 min-w-0">
                  <div className="text-sm font-semibold text-white leading-tight truncate">{item.name}</div>
                  {item.tag && (
                    <span className="text-[10px] sm:text-xs text-primary font-bold">{item.tag}</span>
                  )}
                </div>
                <div className="text-primary font-black text-base sm:text-lg shrink-0">
                  {item.price}
                  <span className="text-[10px] text-zinc-500 font-normal ml-0.5">rs</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Special deals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 sm:mt-20"
        >
          <h3 className="text-2xl sm:text-3xl font-black text-center mb-7 sm:mb-10">SPECIAL DEALS</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {deals.map((deal, i) => (
              <motion.div
                key={deal.name}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-gradient-to-br from-zinc-900 to-zinc-800 border border-primary/20 rounded-2xl p-5 sm:p-6 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-full -translate-y-5 translate-x-5" />
                <div className="text-[10px] sm:text-xs font-bold text-primary uppercase tracking-widest mb-2">{deal.name}</div>
                <div className="text-3xl sm:text-4xl font-black text-white mb-3 sm:mb-4">
                  Rs. {deal.price.toLocaleString()}
                </div>
                <ul className="space-y-1.5">
                  {deal.items.map((item) => (
                    <li key={item} className="text-zinc-400 text-xs sm:text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-zinc-600 text-xs mt-5 sm:mt-6">7% service charges applicable · Prices exclusive of GST</p>
        </motion.div>
      </div>
    </section>
  );
}
