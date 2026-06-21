import React from "react";
import { motion } from "motion/react";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
}

export default function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  duration = 0.6,
}: ScrollRevealProps) {
  const getXAndY = () => {
    switch (direction) {
      case "up":
        return { x: 0, y: 35 };
      case "down":
        return { x: 0, y: -35 };
      case "left":
        return { x: 35, y: 0 };
      case "right":
        return { x: -35, y: 0 };
      default:
        return { x: 0, y: 0 };
    }
  };

  const offset = getXAndY();

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.16, 1, 0.3, 1], // premium out-expo response curve
      }}
    >
      {children}
    </motion.div>
  );
}
