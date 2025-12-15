"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const footerLinks = [
  {
    title: "Company",
    links: [
      { name: "Product", href: "/product" },
      { name: "Careers", href: "/careers" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    title: "People",
    links: [
      { name: "About", href: "/about" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
    ],
  },
];

export default function Footer() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".footer-title-char", {
        y: 150,
        opacity: 0,
        duration: 1.2,
        stagger: 0.05,
        ease: "power4.out",
      })
        .from(
          ".footer-divider",
          {
            scaleX: 0,
            transformOrigin: "left",
            duration: 1.5,
            ease: "expo.inOut",
          },
          "-=1.0"
        )
        .from(
          ".footer-column",
          {
            y: 40,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=1.2"
        )
        .from(
          ".footer-bottom",
          {
            opacity: 0,
            y: 20,
            duration: 1,
            ease: "power2.out",
          },
          "-=0.8"
        );
    },
    { scope: container }
  );

  return (
    <footer
      ref={container}
      className="relative w-full bg-[#FDFCFB] text-neutral-900 pt-32 pb-12 px-6 md:px-12 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-20 relative z-10">
          <h1 className="text-[14vw] leading-[0.8] font-[family-name:var(--font-playfair)] tracking-tighter text-black select-none">
            {"Colsy".split("").map((char, i) => (
              <span key={i} className="footer-title-char inline-block">
                {char}
              </span>
            ))}
          </h1>
        </div>

        <div className="footer-divider w-full h-[1px] bg-neutral-200 mb-4" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-8">
          <div className="lg:col-span-5 footer-column">
            <p className="text-2xl md:text-3xl text-neutral-600 font-light leading-tight max-w-md">
              Building intelligence for the world&apos;s most demanding
              workloads.
            </p>
            <div className="mt-12 flex flex-col gap-2">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
                Headquarters
              </span>
              <p className="text-neutral-600 font-light">
                India
              </p>
            </div>
          </div>
          
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            {footerLinks.map((column, idx) => (
              <div key={idx} className="footer-column flex flex-col gap-8">
                <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
                  [{column.title}]
                </h3>
                <ul className="flex flex-col gap-4">
                  {column.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <Link
                        href={link.href}
                        className="group flex items-center gap-2 text-lg text-neutral-500 hover:text-black transition-colors duration-300 font-light"
                      >
                        <span className="w-0 group-hover:w-2 h-[1px] bg-black transition-all duration-300" />
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom flex flex-col md:flex-row justify-between items-end md:items-center pt-8 border-t border-neutral-200">
          <div className="flex flex-col gap-1">
            <p className="text-xs text-neutral-400 font-mono uppercase tracking-wider">
              © {new Date().getFullYear()} Colsy
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
