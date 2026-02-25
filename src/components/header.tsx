"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";

type THeaderProps = {
  className?: string;
};

const Header: React.FC<THeaderProps> = ({ className }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <>
      <nav
        className={`fixed top-0 backdrop-blur-sm bg-white/30 left-0 right-0 z-[100] ${
          className || ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 text-foreground">
            <div className="flex items-center">
              <Link href={"/"}>
                <div className="text-3xl font-bold font-poppins px-4 py-1">
                  Kuat Solutions
                </div>
              </Link>
            </div>
            <div className="sm:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(true)}
              >
                <Menu className="size-5" />
              </Button>
            </div>
            <ul className="hidden sm:flex gap-8 items-center ml-auto">
              <li className="">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-2 text-xl rounded-md transition-colors font-medium"
                >
                  <Link href="/about" className="block">
                    About
                  </Link>
                </motion.div>
              </li>
              <li className="">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-2 text-xl rounded-md transition-colors  font-medium"
                >
                  <Link href="/services" className="block">
                    Services
                  </Link>
                </motion.div>
              </li>
              <li className="">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-2 text-xl rounded-md transition-colors font-medium"
                >
                  <Link href="/products" className="block">
                    Products
                  </Link>
                </motion.div>
              </li>
              <li className="">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-2 text-xl rounded-md transition-colors font-medium"
                >
                  <Link href="/partners" className="block">
                    Partners
                  </Link>
                </motion.div>
              </li>
              <li className="">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-2 text-xl rounded-md transition-colors font-medium"
                >
                  <Link href="/contact" className="block">
                    Contact
                  </Link>
                </motion.div>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-background z-[102] sm:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-4 right-4"
                onClick={() => setIsMenuOpen(false)}
              >
                <X />
              </Button>
              <ul className="mt-16 p-4 space-y-4 text-lg">
                {[
                  { href: "/", label: "Home" },
                  { href: "/about", label: "About" },
                  { href: "/services", label: "Services" },
                  { href: "/products", label: "Products" },
                  { href: "/partners", label: "Partners" },
                  { href: "/contact", label: "Contact" },
                ].map(({ href, label }, index) => (
                  <motion.li
                    key={href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={href}
                      className="block w-full text-center"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
