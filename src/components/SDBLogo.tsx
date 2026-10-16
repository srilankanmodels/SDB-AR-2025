/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * SDB Bank Logo Component - Official Transparent Brand Logo
 * Statically loads the transparent logo without database dependency
 */

import { useState } from "react";
import sdbLogoTransparent from "../assets/images/sdb_logo_transparent.png";

interface SDBLogoProps {
  className?: string;
  iconOnly?: boolean;
  inverted?: boolean;
}

export default function SDBLogo({ className = "h-9", iconOnly = false, inverted = false }: SDBLogoProps) {
  const [imgFallbackLevel, setImgFallbackLevel] = useState(0);

  // Directly use the official transparent logo (static local asset, no database dependency)
  const primaryLogo = sdbLogoTransparent || "/src/assets/images/sdb_logo_transparent.png";
  const fallbackLogo = "/src/assets/images/sdb_logo_transparent.png";

  const activeSrc = iconOnly 
    ? "/assets/images/sdb_bank_icon.png" 
    : (imgFallbackLevel === 0 ? primaryLogo : (imgFallbackLevel === 1 ? fallbackLogo : null));

  // Render official image logo by default
  if (activeSrc) {
    return (
      <div className={`inline-flex items-center select-none ${className}`}>
        <img
          src={activeSrc}
          alt="SANASA Development Bank PLC - SDB bank"
          onError={() => setImgFallbackLevel(prev => prev + 1)}
          className={`h-full w-auto object-contain max-w-full transition-all duration-300 ${
            inverted ? "brightness-0 invert drop-shadow-[0_2px_8px_rgba(255,255,255,0.3)]" : ""
          }`}
          style={{ maxHeight: "100%" }}
        />
      </div>
    );
  }

  // Fallback vector SVG if image fails
  const logoTextSDB = "SDB";
  const logoTextBank = "bank";
  const logoColor = inverted ? "#FFFFFF" : "#2B80C5";
  const logoTextColorBank = inverted ? "#F1F5F9" : "#4D4D4F";

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Authentic SDB Swirl Spiral SVG Icon */}
      <svg
        viewBox="0 0 100 100"
        className="h-full w-auto shrink-0 transition-colors duration-300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outermost sweeping arc */}
        <path
          d="M 88 50 C 88 74 71 92 48 92 C 23 92 6 74 6 50 C 6 24 24 6 50 6 C 69 6 84 17 88 34"
          stroke={logoColor}
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Second inner sweeping arc */}
        <path
          d="M 78 50 C 78 67 65 80 48 80 C 30 80 16 66 16 48 C 16 29 30 16 48 16 C 61 16 72 25 75 38"
          stroke={logoColor}
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Third inner sweeping arc */}
        <path
          d="M 68 50 C 68 60 59 68 48 68 C 37 68 27 58 27 46 C 27 34 37 26 48 26 C 56 26 63 32 65 41"
          stroke={logoColor}
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Center core 'S' wave */}
        <path
          d="M 40 37 C 45 37 50 40 50 45 C 50 50 41 52 41 57 C 41 62 47 64 52 64"
          stroke={logoColor}
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>

      {/* Brand Typography using branding related properties */}
      {!iconOnly && (
        <div className="flex items-baseline text-left font-sans select-none tracking-tight">
          <span 
            className="font-black text-2xl md:text-3xl leading-none transition-colors duration-300"
            style={{ 
              fontFamily: 'system-ui, -apple-system, sans-serif',
              color: logoColor
            }}
          >
            {logoTextSDB}
          </span>
          <span 
            className="font-serif font-medium text-xl md:text-2xl leading-none ml-1 tracking-normal transition-colors duration-300"
            style={{ 
              fontFamily: 'Georgia, Cambria, "Times New Roman", Times, serif',
              color: logoTextColorBank
            }}
          >
            {logoTextBank}
          </span>
        </div>
      )}
    </div>
  );
}
