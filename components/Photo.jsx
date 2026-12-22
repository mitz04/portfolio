"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { FiShoppingCart } from "react-icons/fi";
import { SiNextdotjs, SiPhp, SiWordpress } from "react-icons/si";

// Decorative tool badges sitting on the ring.
const badges = [
  { icon: SiWordpress, position: "left-[2%] top-[14%]" },
  { icon: FiShoppingCart, position: "right-[2%] top-[14%]" },
  { icon: SiPhp, position: "bottom-[12%] left-[4%]" },
  { icon: SiNextdotjs, position: "bottom-[12%] right-[4%]" },
];

const Photo = () => {
  const reduced = useReducedMotion();

  return (
    <div className="relative flex items-center justify-center">
      {/* Ambient glow behind the portrait */}
      <div
        aria-hidden
        className="absolute h-[260px] w-[260px] rounded-full bg-accent/25 blur-[90px] xl:h-[420px] xl:w-[420px]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        // Was a ~2.4s delayed reveal — now snappy.
        transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {/* Portrait */}
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <div className="relative h-[280px] w-[280px] mix-blend-lighten xl:h-[470px] xl:w-[470px]">
            <Image
              src="/assets/profile.png"
              priority
              quality={85}
              fill
              sizes="(max-width: 1280px) 280px, 470px"
              alt="Mitz Mia Castillo"
              className="object-contain"
            />
          </div>
        </div>

        {/* Animated accent ring */}
        <motion.svg
          className="h-[300px] w-[300px] xl:h-[506px] xl:w-[506px]"
          fill="transparent"
          viewBox="0 0 506 506"
          xmlns="http://www.w3.org/2000/svg"
        >
          <motion.circle
            cx="253"
            cy="256"
            r="250"
            stroke="#8488f0"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ strokeDasharray: "24 10 0 0" }}
            animate={reduced ? { strokeDasharray: "16 25 92 72" } : {
              strokeDasharray: ["15 120 25 25", "16 25 92 72", "4 250 22 22"],
              rotate: [120, 360],
            }}
            transition={reduced ? { duration: 0 } : {
              duration: 20,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        </motion.svg>

        {badges.map(({ icon: Icon, position }, i) => (
          <span
            key={position}
            aria-hidden
            className={`sc-float absolute z-20 flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 bg-surface-2 text-xl text-accent-soft shadow-card xl:h-16 xl:w-16 xl:text-3xl ${position}`}
            style={{ animationDelay: `${i * -1.1}s` }}
          >
            <Icon />
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default Photo;
