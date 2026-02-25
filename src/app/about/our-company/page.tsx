import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import { Calendar, Globe, Award, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Company - History & Mission | Kuat Solutions",
  description:
    "Founded in 2020 in Hong Kong, Kuat Solutions specializes in hydraulic engineering, automation, and global logistics.",
  openGraph: {
    title: "Our Company - Kuat Solutions",
    description: "Premier hydraulic solutions provider.",
  },
};

export default function OurCompany() {
  const stats = [
    { number: "2020", label: "Founded", icon: Calendar },
    { number: "50+", label: "Projects Delivered", icon: Award },
    { number: "15+", label: "Countries Served", icon: Globe },
    { number: "20+", label: "Team Members", icon: Users },
  ];

  return (
    <main className="min-h-screen py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-16 text-gray-900">
          Our Company
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="flex items-center justify-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <Image
                    width={200}
                    height={200}
                    src="/images/team-1.png"
                    alt="Team member 1"
                    className="rounded-lg object-cover w-full h-48"
                  />
                </div>
                <div className="relative mt-8">
                  <Image
                    width={200}
                    height={200}
                    src="/images/team-2.png"
                    alt="Team member 2"
                    className="rounded-lg object-cover w-full h-48"
                  />
                </div>
                <div className="relative">
                  <Image
                    width={200}
                    height={200}
                    src="/images/team-3.png"
                    alt="Team member 3"
                    className="rounded-lg object-cover w-full h-48"
                  />
                </div>
                <div className="relative mt-8 flex items-center justify-center">
                  <div className="w-full h-48 bg-black rounded-lg flex items-center justify-center">
                    <span className="text-white text-lg font-semibold">
                      +20
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-lg leading-relaxed mb-8 text-gray-700">
              Kuat Solutions was founded in 2020 in Hong Kong as a premier
              provider of hydraulic engineering solutions. Our mission is to
              deliver innovative automation systems that enhance project
              efficiency and drive global progress.
            </p>
            <p className="text-lg leading-relaxed mb-8 text-gray-700">
              With over three years of experience, we specialize in project
              management, sourcing, trading, import/export, and logistics,
              serving clients worldwide with a commitment to quality,
              reliability, and client-focused excellence.
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-12 text-gray-900">
            Our Achievements
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-black rounded-lg flex items-center justify-center">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold mb-2 text-gray-900">
                  {stat.number}
                </div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8  border rounded-2xl">
          <h3 className="text-xl font-bold mb-4 text-gray-900">
            Our Expertise
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <div className="w-2 h-2 bg-black rounded-full mt-2"></div>
              <div>
                <h4 className="font-semibold mb-1 text-gray-900">
                  Hydraulic Engineering
                </h4>
                <p className="text-gray-600 text-sm">
                  Advanced hydraulic systems and automation solutions
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-2 h-2 bg-black rounded-full mt-2"></div>
              <div>
                <h4 className="font-semibold mb-1 text-gray-900">
                  Global Sourcing
                </h4>
                <p className="text-gray-600 text-sm">
                  Strategic procurement from trusted worldwide partners
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-2 h-2 bg-black rounded-full mt-2"></div>
              <div>
                <h4 className="font-semibold mb-1 text-gray-900">
                  Project Management
                </h4>
                <p className="text-gray-600 text-sm">
                  End-to-end project execution and oversight
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-2 h-2 bg-black rounded-full mt-2"></div>
              <div>
                <h4 className="font-semibold mb-1 text-gray-900">
                  Logistics & Trading
                </h4>
                <p className="text-gray-600 text-sm">
                  Comprehensive import/export and supply chain solutions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
