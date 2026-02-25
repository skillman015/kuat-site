import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Kuat Solutions - Innovative Hydraulic Solutions Worldwide",
  description:
    "Delivering expert hydraulic engineering, automation systems, and global logistics for efficient project management and sourcing.",
  openGraph: {
    title: "Kuat Solutions",
    description:
      "Leading provider of hydraulic solutions and automation systems.",
    images: "/images/studio.png",
  },
};
import React from "react";

export default function Home() {
  return (
    <main className="relative z-10 min-h-screen">
      <section
        id="home"
        className="relative h-screen flex items-center justify-center pt-16"
      >
        <Image
          src="/images/studio.png"
          fill
          alt="Kuat Solutions"
          className="object-cover object-center grayscale-100"
        />
        <div className="absolute inset-0 bg-black/20"></div>{" "}
        {/* Overlay for contrast */}
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-6xl md:text-8xl font-bold mb-4 drop-shadow-lg">
            Kuat Solutions
          </h1>
          <p className="text-xl md:text-3xl font-medium mb-8 drop-shadow-lg">
            Delivering Innovative Hydraulic Solutions Worldwide
          </p>
        </div>
      </section>
      <section className="relative min-h-70 gap-20 max-w-7xl mx-auto flex flex-col justify-center p-8 sm:p-16">
        <div className="flex sm:flex-row flex-col w-full items-start gap-10">
          <h1 className="text-2xl whitespace-nowrap min-w-[20%] font-bold">
            About Us
          </h1>
          <p className="text-4xl text-muted-foreground font-normal">
            Founded in{" "}
            <span className="font-bold text-foreground">2020 in Hong Kong</span>
            , our{" "}
            <span className="font-bold text-foreground">
              expert team delivers innovative
            </span>{" "}
            hydraulic engineering solutions. We specialize in{" "}
            <span className="font-bold text-foreground">
              automation systems
            </span>{" "}
            and{" "}
            <span className="font-bold text-foreground">
              global project management
            </span>
            , delivering excellence across multiple countries.
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-5">
          <div className="flex w-full md:flex-none md:max-w-[60%] gap-2 md:gap-5 justify-center items-center">
            <Image
              width={500}
              height={500}
              src="/images/team-1.png"
              alt="kuat solutions team"
              className="rounded-lg flex-1 min-w-0 aspect-square object-cover h-16 md:h-24 lg:h-60"
            />
            <Image
              width={500}
              height={500}
              src="/images/team-2.png"
              alt="kuat solutions team"
              className="rounded-lg flex-1 min-w-0 aspect-square object-cover h-16 md:h-24 lg:h-60"
            />
            <Image
              width={500}
              height={500}
              src="/images/team-3.png"
              alt="kuat solutions team"
              className="rounded-lg flex-1 min-w-0 aspect-square object-cover h-16 md:h-24 lg:h-60"
            />
          </div>
          <div className="w-full md:w-[40%] items-end flex text-lg p-4 md:p-0">
            <p>
              Our expert team combines deep hydraulic engineering knowledge with
              comprehensive project management expertise. We deliver tailored
              solutions— from precision component sourcing to complete system
              implementation—ensuring our clients achieve operational excellence
              and competitive advantage in their industries.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 w-full gap-10 items-center">
          <div className="flex flex-col h-full border-l-2 pl-4">
            <h2 className="text-4xl font-bold mb-4">50+</h2>
            <p className="text-lg text-muted-foreground">
              Hydraulic projects successfully delivered across multiple
              countries with precision and reliability.
            </p>
          </div>
          <div className="flex flex-col h-full border-l-2 pl-4">
            <h2 className="text-4xl font-bold mb-4">10+</h2>
            <p className="text-lg text-muted-foreground">
              Hydraulic engineering specialists with expertise in automation
              systems and global logistics.
            </p>
          </div>
          <div className="flex flex-col h-full border-l-2 pl-4">
            <h2 className="text-4xl font-bold mb-4">5+</h2>
            <p className="text-lg text-muted-foreground">
              Strategic partnerships with leading hydraulic manufacturers and
              global suppliers worldwide.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
