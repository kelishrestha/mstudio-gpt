"use client";

import { motion } from "framer-motion";

export default function NotificationDot() {
  return (
    <div className="absolute top-0 -left-1 z-20">
      <motion.span
        className="relative flex h-3 w-3"
        animate={{ scale: [1, 1.6, 1] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Outer pulse ring */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-green-300 opacity-75" />

        {/* Inner solid dot */}
        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-300" />
      </motion.span>
    </div>
  );
}
