import type { Metadata } from "next";
import Image from "next/image";
import { Mail, Phone, MapPin, Award, Target } from "lucide-react";

export const metadata: Metadata = {
  title: "Our CEO - Aizhan Kuatbayeva | Kuat Solutions",
  description:
    "Meet Aizhan Kuatbayeva, Founder and CEO of Kuat Solutions, leading innovative hydraulic engineering and global trade.",
  openGraph: {
    title: "Our CEO - Kuat Solutions",
    description: "Leadership in hydraulic solutions.",
    images: "/images/ceo.jpg",
  },
};

export default function OurCEO() {
  return (
    <main className="min-h-screen py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-16 text-gray-900">
          Our CEO
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* CEO Image and Info */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-black rounded-full transform translate-x-4 translate-y-4"></div>
              <Image
                width={192}
                height={192}
                src="/images/bg.png"
                alt="Aizhan Kuatbayeva - CEO of Kuat Solutions"
                className="relative w-48 h-48 rounded-full mx-auto lg:mx-0 object-cover border-4 border-white"
              />
            </div>

            <h2 className="text-2xl font-bold mb-2 text-gray-900">
              Aizhan Kuatbayeva
            </h2>
            <p className="text-gray-600 mb-6">
              Founder & Chief Executive Officer
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center justify-center lg:justify-start space-x-3">
                <Mail className="w-5 h-5 text-gray-900" />
                <span className="text-gray-700">
                  aizhan.kuatbayeva@kuatsolutions.com
                </span>
              </div>
              <div className="flex items-center justify-center lg:justify-start space-x-3">
                <Phone className="w-5 h-5 text-gray-900" />
                <span className="text-gray-700">+852 XXXX XXXX</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start space-x-3">
                <MapPin className="w-5 h-5 text-gray-900" />
                <span className="text-gray-700">Hong Kong, China</span>
              </div>
            </div>
          </div>

          {/* Bio and Achievements */}
          <div className="flex flex-col justify-center">
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4 text-gray-900">
                Leadership Vision
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Aizhan Kuatbayeva, Founder and CEO of Kuat Solutions, brings
                extensive experience in engineering, international trade, and
                hydraulic systems. Passionate about innovation, Aizhan leads our
                team with a vision to provide cutting-edge solutions that
                empower clients to achieve operational excellence worldwide.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Under her guidance, Kuat Solutions has established strong
                partnerships and delivered successful projects across multiple
                countries, consistently exceeding client expectations through
                technical expertise and commitment to excellence.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 border rounded-xl">
                <Award className="w-8 h-8 text-gray-900 mb-3" />
                <h4 className="font-semibold mb-2 text-gray-900">10+ Years</h4>
                <p className="text-gray-600 text-sm">Engineering Experience</p>
              </div>
              <div className="p-6 border rounded-xl">
                <Target className="w-8 h-8 text-gray-900 mb-3" />
                <h4 className="font-semibold mb-2 text-gray-900">
                  50+ Projects
                </h4>
                <p className="text-gray-600 text-sm">Successfully Delivered</p>
              </div>
            </div>
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="p-8  border rounded-2xl">
          <h3 className="text-xl font-bold mb-6 text-gray-900 text-center">
            Leadership Philosophy
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <h4 className="font-semibold mb-2 text-gray-900">
                Innovation First
              </h4>
              <p className="text-gray-600 text-sm">
                Embracing cutting-edge technology to solve complex challenges
              </p>
            </div>
            <div className="text-center">
              <h4 className="font-semibold mb-2 text-gray-900">
                Client Success
              </h4>
              <p className="text-gray-600 text-sm">
                Focusing on delivering measurable value and lasting partnerships
              </p>
            </div>
            <div className="text-center">
              <h4 className="font-semibold mb-2 text-gray-900">
                Global Impact
              </h4>
              <p className="text-gray-600 text-sm">
                Driving sustainable engineering solutions worldwide
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
