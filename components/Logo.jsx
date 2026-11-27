"use client";
import { useState } from "react";
import Image from "next/image";
import { brand } from "./content";

export default function Logo({ className = "h-9", textClass = "text-xl" }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className={`font-display font-semibold tracking-tight ${textClass}`}>AFIAP</span>;
  return (
    <span className={brand.logoPlate ? "inline-flex items-center rounded-xl bg-white px-3 py-1.5" : "inline-flex items-center"}>
      <Image src={brand.logo} alt="AFIAP, Azerbaijan First IT Assistance Platform" width={brand.logoWidth} height={brand.logoHeight} priority onError={() => setFailed(true)} className={`w-auto object-contain ${className}`} />
    </span>
  );
}
