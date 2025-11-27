"use client";
import React from "react";
import { motion } from "framer-motion";

// Cast motion.div to any to allow passing HTML attributes like className without strict typing errors
const MotionDiv = motion.div as any;

export default function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
      className="max-w-[1400px] mx-auto"
    >
      {children}
    </MotionDiv>
  );
}
