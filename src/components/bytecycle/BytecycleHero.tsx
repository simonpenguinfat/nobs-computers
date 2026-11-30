"use client";

import { useEffect, useRef } from "react";
import { Anybody, Hanken_Grotesk } from "next/font/google";
import { heroMarkup } from "./hero-markup";
import { startHero } from "./hero-script";
import "./hero.css";

const anybody = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anybody", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });
const html = { __html: heroMarkup };

export default function BytecycleHero() {
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const stop = startHero();
    return () => {
      started.current = false;
      stop();
    };
  }, []);
  return <div className={`bc ${anybody.variable} ${hanken.variable}`} dangerouslySetInnerHTML={html} />;
}
