import type { Metadata } from "next";
import React from "react";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Products - Hydraulic Motors, Pumps & More | Kuat Solutions",
  description:
    "Discover our range of high-quality hydraulic products including motors, pumps, valves, cylinders, and filtration systems.",
  openGraph: {
    title: "Products - Kuat Solutions",
    description: "Quality hydraulic components for industrial applications.",
    images: "/images/motor.png",
  },
};

const categories = [
  {
    name: "Hydraulic Motor",
    image: "/images/motor.png",
    description: "High-performance motors for various hydraulic applications.",
  },
  {
    name: "Pumps",
    image: "/images/pump.png",
    description:
      "Reliable hydraulic pumps to meet diverse system requirements.",
  },
  {
    name: "Power Packs",
    image: "/images/power-pack.png",
    description: "Compact power units for efficient hydraulic power delivery.",
  },
  {
    name: "Valves",
    image: "/images/valve.png",
    description:
      "Precision valves for controlling hydraulic flow and pressure.",
  },
  {
    name: "Cylinder",
    image: "/images/cylinder.png",
    description: "Robust hydraulic cylinders for linear motion in machinery.",
  },
  {
    name: "Pressure Regulator",
    image: "/images/pressure.png",
    description: "Devices to maintain stable pressure in hydraulic systems.",
  },
  {
    name: "Reservoir",
    image: "/images/reservoir.png",
    description: "Hydraulic fluid storage tanks for system reservoirs.",
  },
  {
    name: "Pipes",
    image: "/images/pipes.png",
    description: "Durable piping components for hydraulic fluid transport.",
  },
  {
    name: "Filter",
    image: "/images/filtration.png",
    description:
      "Filtration systems to keep hydraulic fluid clean and efficient.",
  },
  {
    name: "Pressure Gauge",
    image: "/images/gauge.png",
    description: "Instruments for accurate pressure monitoring in systems.",
  },
];

export default function Products() {
  return (
    <main className="min-h-screen py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-16">
          Products We Work With
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div key={index} className="p-6 border rounded-xl">
              <Image
                src={category.image}
                width={400}
                height={300}
                alt={`${category.name}`}
                className="w-full h-48 object-cover rounded-md mb-4"
              />
              <h2 className="text-2xl font-bold mb-2">{category.name}</h2>
              <p className="text-gray-600">{category.description}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
