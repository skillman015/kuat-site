import type { Metadata } from "next";
import React from "react";
import { Lightbulb, Award, Handshake } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Values - Innovation, Excellence, Integrity | Kuat Solutions",
  description:
    "Core values guiding Kuat Solutions: innovation in hydraulics, excellence in service, and integrity in operations.",
  openGraph: {
    title: "Our Values - Kuat Solutions",
    description: "Principles driving our success.",
  },
};

export default function OurValues() {
  return (
    <main className="min-h-screen py-20 ">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-16 ">Our Values</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <div className="group p-8 rounded-xl border transition-all duration-300 ">
            <div className="w-16 h-16 mx-auto mb-6 border rounded-lg flex items-center justify-center transition-colors">
              <Lightbulb className="w-8 h-8 text-black " />
            </div>
            <h2 className="text-2xl font-bold mb-4  text-center">Innovation</h2>
            <p className="text-gray-600 text-center leading-relaxed">
              We embrace innovation by staying ahead of industry trends and
              developing creative solutions to complex hydraulic challenges. Our
              team continuously explores new technologies to enhance efficiency
              and performance in every project.
            </p>
          </div>
          <div className="group p-8 rounded-xl border transition-all duration-300 ">
            <div className="w-16 h-16 mx-auto mb-6 border rounded-lg flex items-center justify-center transition-colors">
              <Award className="w-8 h-8 text-black " />
            </div>
            <h2 className="text-2xl font-bold mb-4  text-center">Excellence</h2>
            <p className="text-gray-600 text-center leading-relaxed">
              Excellence is at the core of everything we do. We commit to
              delivering superior quality in materials, execution, and service,
              ensuring our clients receive reliable and high-performing
              hydraulic solutions.
            </p>
          </div>
          <div className="group p-8 rounded-xl border transition-all duration-300 ">
            <div className="w-16 h-16 mx-auto mb-6 border rounded-lg flex items-center justify-center transition-colors">
              <Handshake className="w-8 h-8 text-black " />
            </div>
            <h2 className="text-2xl font-bold mb-4  text-center">Integrity</h2>
            <p className="text-gray-600 text-center leading-relaxed">
              Integrity guides our operations, from transparent dealings with
              partners to ethical practices in sourcing and delivery. We build
              lasting relationships based on trust, honesty, and accountability.
            </p>
          </div>
        </div>
        <div className="text-center p-8  rounded-2xl">
          <p className="text-lg leading-relaxed  max-w-4xl mx-auto">
            These core values guide our daily operations and long-term strategy,
            fostering a culture of continuous improvement and strong client
            relationships in everything we do at Kuat Solutions.
          </p>
        </div>
      </div>
    </main>
  );
}
