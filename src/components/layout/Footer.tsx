"use client";

import Image from "next/image";

export default function Footer() {

  return (

    <footer className="bg-[#050B18] border-t border-white/10 py-20 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Top Section */}
        <div className="grid md:grid-cols-3 gap-16">

          {/* Brand */}
          <div>

            <div className="flex items-center gap-4">

              <div className="relative w-16 h-16">

                <Image
                  src="/Images/logo/loggo.jpeg"
                  alt="FreshBurst Logo"
                  fill
                  className="object-cover rounded-full"
                />

              </div>

              <div>

                <h2 className="text-3xl font-black text-white">
                  FreshBurst
                </h2>

                <p className="text-green-400">
                  Natural Juice Store
                </p>

              </div>

            </div>

            <p className="text-gray-400 leading-relaxed mt-8 max-w-md">

              Refreshing your lifestyle with premium handcrafted natural juices
              made from fresh fruits and vegetables.

            </p>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-white text-2xl font-bold mb-8">
              Quick Links
            </h3>

            <div className="flex flex-col gap-5 text-gray-400 text-lg">

              <a href="#" className="hover:text-green-400 transition">
                Home
              </a>

              <a href="#products" className="hover:text-green-400 transition">
                Products
              </a>

              <a href="#about" className="hover:text-green-400 transition">
                About
              </a>

              <a href="#faq" className="hover:text-green-400 transition">
                FAQ
              </a>

            </div>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-white text-2xl font-bold mb-8">
              Contact
            </h3>

            <div className="space-y-5 text-gray-400 text-lg">

              <p>
                WhatsApp: +233 534 020 740
              </p>

              <p>
                Instagram: @freshburstjuice
              </p>

              <p>
                Email: hello@freshburst.com
              </p>

            </div>

          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-16 pt-8 text-center text-gray-500">

          © 2026 FreshBurst. All rights reserved.

        </div>

      </div>

    </footer>

  );
}