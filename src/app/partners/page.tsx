import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/utils";

export const metadata: Metadata = {
  title: "Our Partners - Global Hydraulic Manufacturers | Kuat Solutions",
  description:
    "Meet our trusted partners including BEB Hydraulic, Parker, and Roquet for premium hydraulic solutions worldwide.",
  openGraph: {
    title: "Partners - Kuat Solutions",
    description: "Collaborating with leading hydraulic experts.",
  },
};

const partners = [
  {
    name: "BEB Hydraulic",
    url: "https://bebhydraulic.kz/",
    logo: "/images/beb.png",
  },
  {
    name: "Yunnei Power",
    url: "https://en.yunneidongli.com/",
    logo: "/images/yunnei.png",
  },
  {
    name: "FKS Power Generation",
    url: "https://www.fkspowergeneration.com/en/",
    logo: "/images/fks.png",
    className: "o",
  },
  {
    name: "Oleoweb",
    url: "https://oleoweb.com/",
    logo: "/images/oleoweb.jpg",
  },
  {
    name: "Parker",
    url: "https://www.parker.com/",
    logo: "/images/parker.png",
  },
  {
    name: "Roquet",
    url: "https://www.roquetgroup.com/",
    logo: "/images/roquet.png",
    className: "bg-black",
  },
  {
    name: "Uniflex",
    url: "https://www.uniflex-hydraulics.com/",
    logo: "/images/uniflex.webp",
  },
];

export default function Partners() {
  return (
    <main className="min-h-screen py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-16">Our Partners</h1>
        <p className="text-lg text-center mb-8">
          We collaborate with leading global manufacturers and suppliers to
          ensure the highest quality hydraulic components and solutions for our
          clients.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {partners.map((partner, index) => (
            <Link
              key={index}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div
                className={cn(
                  "p-8 h-full rounded-lg border flex items-center justify-center",
                  partner.className
                )}
              >
                <Image
                  width={150}
                  height={150}
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  className="max-w-full object-contain"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
