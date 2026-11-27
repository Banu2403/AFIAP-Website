"use client";
import { motion } from "framer-motion";
import Icon from "./Icon";
import { social } from "./content";

export default function SocialLinks({ size = "md", className = "" }) {
  const small = size === "sm";
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {social.map((s) => {
        const external = s.href.startsWith("http");
        return (
          <li key={s.id}>
            <motion.a
              href={s.href}
              aria-label={s.label}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 380, damping: 20 }}
              className={`flex items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-royal hover:bg-royal hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal ${small ? "h-9 w-9" : "h-11 w-11"}`}
            >
              <Icon id={s.id} className={small ? "h-4 w-4" : "h-5 w-5"} />
            </motion.a>
          </li>
        );
      })}
    </ul>
  );
}
