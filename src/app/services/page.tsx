import type { Metadata } from "next";
import React from "react";
import { FolderOpen, Package, Ship, Truck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Services - Project Management, Sourcing & Logistics | Kuat Solutions",
  description:
    "Explore our comprehensive services in hydraulic project management, global sourcing, import/export, and logistics solutions.",
  openGraph: {
    title: "Our Services - Kuat Solutions",
    description: "Expert hydraulic services for worldwide projects.",
  },
};

export default function Services() {
  const services = [
    {
      icon: FolderOpen,
      title: "Project Management",
      description:
        "We provide comprehensive project management and support to ensure your hydraulic projects are delivered on time and within budget. Our experienced team handles everything from initial planning to final implementation, offering dedicated support throughout the lifecycle of your project.",
      features: [
        "End-to-end project oversight",
        "Timeline & budget management",
        "Risk assessment & mitigation",
        "Quality assurance",
      ],
    },
    {
      icon: Package,
      title: "Sourcing and Trading",
      description:
        "Our sourcing materials service connects you with high-quality hydraulic components from trusted global suppliers. We manage the entire procurement process, ensuring cost-effectiveness, reliability, and timely delivery to meet your specific project requirements.",
      features: [
        "Global supplier network",
        "Quality verification",
        "Cost optimization",
        "Just-in-time delivery",
      ],
    },
    {
      icon: Ship,
      title: "Import/Export",
      description:
        "Kuat Solutions provides professional import and export services to help clients access global markets and secure the equipment and materials they need. Our company's team of specialists manages the full trade process, from sourcing and procurement to customs clearance and logistics coordination, ensuring smooth cross-border operations.",
      features: [
        "Customs clearance",
        "Trade compliance",
        "Documentation handling",
        "International partnerships",
      ],
    },
    {
      icon: Truck,
      title: "Logistics Solutions",
      description:
        "Our shipping and logistics services guarantee safe and efficient transportation of your hydraulic equipment and materials. We partner with leading carriers to offer customized solutions, including tracking, insurance, and worldwide delivery, minimizing downtime and maximizing reliability for your operations.",
      features: [
        "Real-time tracking",
        "Insurance coverage",
        "Worldwide delivery",
        "24/7 support",
      ],
    },
  ];

  return (
    <main className="min-h-screen py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-16 text-gray-900">
          Our Services
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-xl border hover:border-black transition-all duration-300 bg-white "
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-black  rounded-lg flex items-center justify-center transition-colors">
                <service.icon className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-gray-900 text-center">
                {service.title}
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6 text-center">
                {service.description}
              </p>
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="font-semibold mb-3 text-gray-900">
                  Key Features:
                </h3>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-start space-x-2"
                    >
                      <div className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Section */}
        <div className="mt-16 p-8  rounded-2xl">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 text-center">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-center text-gray-700 mb-8">
            Contact our team today to discuss how we can support your hydraulic
            engineering projects with our comprehensive services.
          </p>
          <div className="text-center">
            <Link href={"/contact"}>
              <Button>Get a Quote</Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
