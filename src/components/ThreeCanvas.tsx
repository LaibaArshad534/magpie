import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

function SteamParticle({ delay, x }: { delay: number; x: string }) {
  return (
    <motion.div
      className="absolute bottom-0 w-1 rounded-full bg-white/20"
      style={{ left: x, height: "40px" }}
      animate={{
        y: [0, -120, -200],
        opacity: [0, 0.6, 0],
        scaleX: [1, 2, 3],
        scaleY: [1, 1.5, 0.5],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        delay,
        ease: "easeOut",
      }}
    />
  );
}

function RotatingRing({ size, duration, color, delay }: { size: number; duration: number; color: string; delay: number }) {
  return (
    <motion.div
      className="absolute top-1/2 left-1/2 rounded-full border"
      style={{
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        borderColor: color,
        transformStyle: "preserve-3d",
      }}
      animate={{
        rotateZ: [0, 360],
        rotateX: [15, 25, 15],
        rotateY: [0, 45, 0],
      }}
      transition={{ duration, repeat: Infinity, delay, ease: "linear" }}
    />
  );
}

function FloatingCube({ size, x, y, delay }: { size: number; x: string; y: string; delay: number }) {
  return (
    <motion.div
      className="absolute border border-primary/20"
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        transformStyle: "preserve-3d",
      }}
      animate={{
        rotateX: [0, 360],
        rotateY: [0, 180, 360],
        rotateZ: [0, 90, 180, 270, 360],
        y: [0, -20, 0],
      }}
      transition={{ duration: 12 + delay, repeat: Infinity, delay, ease: "linear" }}
    />
  );
}

function GlowOrb({ x, y, size, delay }: { x: string; y: string; size: number; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-primary/10 blur-xl"
      style={{ width: size, height: size, left: x, top: y }}
      animate={{
        scale: [1, 1.5, 1],
        opacity: [0.3, 0.7, 0.3],
      }}
      transition={{ duration: 4 + delay, repeat: Infinity, delay, ease: "easeInOut" }}
    />
  );
}

export function HeroScene() {
  return (
    <div
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
      style={{ perspective: "1000px" }}
    >
      <RotatingRing size={500} duration={18} color="rgba(34,255,136,0.12)" delay={0} />
      <RotatingRing size={350} duration={12} color="rgba(34,255,136,0.18)" delay={1} />
      <RotatingRing size={200} duration={8} color="rgba(34,255,136,0.25)" delay={0.5} />
      <RotatingRing size={650} duration={25} color="rgba(34,255,136,0.06)" delay={2} />

      <FloatingCube size={60} x="10%" y="15%" delay={0} />
      <FloatingCube size={40} x="80%" y="60%" delay={1.5} />
      <FloatingCube size={25} x="65%" y="20%" delay={3} />
      <FloatingCube size={50} x="20%" y="70%" delay={2} />

      <GlowOrb x="60%" y="20%" size={200} delay={0} />
      <GlowOrb x="10%" y="60%" size={150} delay={2} />
      <GlowOrb x="75%" y="55%" size={120} delay={1} />

      {[0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5].map((d, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary"
          style={{
            left: `${15 + i * 10}%`,
            bottom: "10%",
          }}
          animate={{
            y: [0, -(80 + i * 20)],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 2.5 + i * 0.3,
            repeat: Infinity,
            delay: d,
            ease: "easeOut",
          }}
        />
      ))}

      <motion.div
        className="absolute left-1/4 top-0 w-px bg-gradient-to-b from-primary/0 via-primary/40 to-primary/0"
        style={{ height: "100%" }}
        animate={{ opacity: [0, 1, 0], scaleY: [0, 1, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
      />
      <motion.div
        className="absolute left-3/4 top-0 w-px bg-gradient-to-b from-primary/0 via-primary/20 to-primary/0"
        style={{ height: "100%" }}
        animate={{ opacity: [0, 0.6, 0], scaleY: [0, 1, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: 2 }}
      />

      <motion.div
        className="absolute top-1/4 left-[8%] w-40 h-40 opacity-10"
        animate={{ rotateZ: [0, 360] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
          <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" stroke="#22ff88" strokeWidth="1" />
          <polygon points="50,15 85,32 85,68 50,85 15,68 15,32" stroke="#22ff88" strokeWidth="0.5" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-[15%] right-[8%] w-24 h-24 opacity-10"
        animate={{ rotateZ: [360, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
          <rect x="10" y="10" width="80" height="80" stroke="#22ff88" strokeWidth="1" transform="rotate(20 50 50)" />
          <rect x="25" y="25" width="50" height="50" stroke="#22ff88" strokeWidth="0.5" transform="rotate(45 50 50)" />
        </svg>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
    </div>
  );
}
