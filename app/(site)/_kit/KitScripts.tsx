"use client";

import { useEffect } from "react";

// The kit's module scripts change the DOM (nav sheet, moments, hover layer), so they start only
// after React has hydrated the page; before that the markup is complete and readable.
const SCRIPTS = [
  "/assets/system.js",
  "/assets/motion/motion.js",
  "/assets/layout/layout.js",
];

export default function KitScripts() {
  useEffect(() => {
    for (const src of SCRIPTS) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
