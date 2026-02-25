import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Contact Kuat Solutions - Get in Touch Today",
  description:
    "Reach out to us in Hong Kong for hydraulic engineering consultations, project inquiries, or partnership opportunities.",
  openGraph: {
    title: "Contact - Kuat Solutions",
    description: "Connect with our team for hydraulic solutions.",
  },
};

export default function Contact() {
  return (
    <main className="min-h-screen py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-16">Contact Us</h1>
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4">Phone</h3>
              <p className="text-lg">+7 700 090 77 52</p>
              <p className="text-lg">+39 344 462 68 20</p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4">Email</h3>
              <p className="text-lg">info@kuat-solutions.com</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4">Address</h3>
              <p className="text-lg">
                Unit 2A, 17F Glenealy Tower, No.1 Glenealy, Hong Kong
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4">Location</h3>
              <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3787.352128739!2d114.154!3d22.278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDE2JzQ3LjEiTiAxMTHCsDA5JzE0LjkiRQ!5e0!3m2!1sen!2sus!4v1630000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
