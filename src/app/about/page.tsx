import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Building2, User, Heart, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "About Kuat Solutions - Our Story and Mission",
  description:
    "Learn about Kuat Solutions' history, leadership, values, and how we work to deliver innovative hydraulic engineering solutions.",
  openGraph: {
    title: "About - Kuat Solutions",
    description: "Discover our company, CEO, values, and work process.",
  },
};

export default function About() {
  return (
    <main className="min-h-screen py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Hero Section with Background */}
        <div className="relative mb-16">
          <div className="absolute inset-0"></div>
          <div className="relative z-10 text-center py-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About Kuat Solutions
            </h1>
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <Link href="/about/our-company">
            <div className="group p-6 rounded-xl border transition-all duration-300 text-center bg-white">
              <div className="w-16 h-16 mx-auto mb-4  rounded-lg flex items-center justify-center transition-colors">
                <Building2 className="w-8 h-8 text-black" />
              </div>
              <h2 className="text-xl font-bold mb-2">Our Company</h2>
              <p className="text-gray-600 text-sm">
                Learn about our history and mission
              </p>
            </div>
          </Link>
          <Link href="/about/our-ceo">
            <div className="group p-6 rounded-xl border   transition-all duration-300 text-center bg-white">
              <div className="w-16 h-16 mx-auto mb-4 border  rounded-lg flex items-center justify-center transition-colors">
                <User className="w-8 h-8 text-black" />
              </div>
              <h2 className="text-xl font-bold mb-2">Our CEO</h2>
              <p className="text-gray-600 text-sm">Meet our visionary leader</p>
            </div>
          </Link>
          <Link href="/about/our-values">
            <div className="group p-6 rounded-xl border   transition-all duration-300 text-center bg-white">
              <div className="w-16 h-16 mx-auto mb-4 border  rounded-lg flex items-center justify-center transition-colors">
                <Heart className="w-8 h-8 text-black" />
              </div>
              <h2 className="text-xl font-bold mb-2">Our Values</h2>
              <p className="text-gray-600 text-sm">Discover what drives us</p>
            </div>
          </Link>
          <Link href="/about/how-we-work">
            <div className="group p-6 rounded-xl border   transition-all duration-300 text-center bg-white">
              <div className="w-16 h-16 mx-auto mb-4 border  rounded-lg flex items-center justify-center transition-colors">
                <CheckCircle className="w-8 h-8 text-black" />
              </div>
              <h2 className="text-xl font-bold mb-2">How We Work</h2>
              <p className="text-gray-600 text-sm">See our process in action</p>
            </div>
          </Link>
        </div>
        <div className="text-center">
          <p className="text-lg">
            Kuat Solutions, based in Hong Kong, is dedicated to providing
            top-tier hydraulic engineering solutions worldwide. We focus on
            innovative automation systems that boost efficiency and
            effectiveness. Explore our story below.
          </p>
        </div>
      </div>
    </main>
  );
}
