import type { Metadata } from "next";
import React from "react";
import { MessageCircle, Package, Wrench, Headphones } from "lucide-react";

export const metadata: Metadata = {
  title: "How We Work - Our Process at Kuat Solutions",
  description:
    "Step-by-step overview of our consultation, sourcing, implementation, and support process for hydraulic projects.",
  openGraph: {
    title: "How We Work - Kuat Solutions",
    description: "Efficient hydraulic project workflow.",
  },
};

export default function HowWeWork() {
  const steps = [
    {
      number: 1,
      icon: MessageCircle,
      title: "Consultation & Planning",
      description:
        "We begin by understanding your specific needs through detailed consultations. Our experts analyze requirements and develop a tailored plan that outlines timelines, resources, and strategies to ensure alignment with your objectives.",
    },
    {
      number: 2,
      icon: Package,
      title: "Sourcing & Procurement",
      description:
        "Utilizing our global network, we source high-quality components from trusted and reliable partners. We manage the procurement process meticulously to guarantee cost-efficiency, compliance, and on-time delivery of all necessary materials.",
    },
    {
      number: 3,
      icon: Wrench,
      title: "Implementation & Support",
      description:
        "We oversee the full implementation, including logistics, installation, rigorous testing, and commissioning. Our ongoing support includes maintenance, troubleshooting, and optimization to ensure long-term performance and reliability.",
    },
    {
      number: 4,
      icon: Headphones,
      title: "Ongoing Partnership",
      description:
        "Beyond implementation, we maintain continuous engagement with our clients. Our team provides regular performance monitoring, system upgrades, and technical assistance to ensure optimal operation.",
    },
  ];

  return (
    <main className="min-h-screen py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-900">
          How We Work
        </h1>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-300 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <div className="group text-center">
                  {/* Step Number Circle */}
                  <div className="relative mb-6">
                    <div className="w-20 h-20 mx-auto bg-black rounded-2xl flex items-center justify-center transition-colors">
                      <step.icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white border-2 border-gray-900 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-gray-900">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 rounded-xl border transition-all duration-300 bg-white hover:bg-gray-50">
                    <h3 className="text-xl font-bold mb-4 text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center p-8  rounded-2xl">
          <p className="text-lg leading-relaxed max-w-4xl mx-auto">
            Throughout our process, we emphasize collaboration, transparency,
            and adaptability to deliver exceptional results that meet and exceed
            client expectations in the hydraulic engineering space.
          </p>
        </div>
      </div>
    </main>
  );
}
