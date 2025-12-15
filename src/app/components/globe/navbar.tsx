"use client";

import React, { useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import Link from "next/link";
import cn from "@/lib/cn";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 420) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: -100, opacity: 0 },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 flex justify-center items-center pt-6 px-4 pointer-events-none"
      )}
    >
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        animate={{
          backgroundColor: scrolled ? "rgba(255, 255, 255, 0.8)" : "rgba(255, 255, 255, 0)",
          backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
          boxShadow: scrolled
            ? "0 10px 15px -3px rgba(115, 115, 115, 0.05), 0 4px 6px -2px rgba(115, 115, 115, 0.05)"
            : "none",
        }}
        className={cn(
          "pointer-events-auto relative flex items-center justify-between px-6 py-3 rounded-full",
          scrolled ? "w-[90%] md:w-[600px]" : "w-full max-w-7xl"
        )}
      >
        <motion.div layout className="relative z-10">
          <Link href="/" className="group">
            <span
              className={cn(
                "font-serif text-2xl tracking-tight font-medium text-neutral-900 transition-colors duration-300",
                "group-hover:text-neutral-600"
              )}
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Colsy
            </span>
          </Link>
        </motion.div>

        <motion.div layout className="flex items-center gap-1 md:gap-2">
          <NavItem href="/product">Product</NavItem>
          <NavItem href="/careers">Careers</NavItem>
          <NavItem href="/contact">Contact</NavItem>

        </motion.div>
      </motion.div>
    </motion.nav>
  );
}

function NavItem({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative px-4 py-2 text-sm font-medium text-neutral-600 transition-colors duration-300 hover:text-neutral-900"
    >
      <AnimatePresence>
        {isHovered && (
          <motion.span
            layoutId="nav-hover"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="absolute inset-0 -z-10 rounded-full bg-neutral-100"
          />
        )}
      </AnimatePresence>
      
      <span className="relative z-10 flex items-center gap-1">
        {children}
      </span>
    </Link>
  );
}
