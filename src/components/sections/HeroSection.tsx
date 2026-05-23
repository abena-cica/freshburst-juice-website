"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {

  return (

    <section
  id="home"
  className="relative min-h-[85vh] md:min-h-screen bg-[#0F172A] overflow-hidden pt-32"
>
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-green-500/20 blur-[150px]" />

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-orange-500/20 blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-center min-h-[85vh] md:min-h-screen">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left"
        >

          <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-semibold">

            100% Natural Fresh Juices

          </span>

          <h1 className="text-3xl md:text-7xl font-black text-white leading-tight mt-6 break-words">

            Freshness In
            <span className="text-green-400"> Every Sip</span>

          </h1>

          <p className="text-gray-300 text-base md:text-lg mt-6 leading-relaxed max-w-lg">

            Refresh your body with our delicious natural fruit juice blends.
            Made from fresh ingredients and packed with nutrients to energize 
            your day.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="#products"
              className="bg-green-500 hover:bg-green-600 transition px-8 py-4 rounded-2xl text-white font-bold text-lg"
            >

              Shop Juices

            </a>

            <a
              href="#about"
              className="border border-white/20 hover:border-green-400 transition px-8 py-4 rounded-2xl text-white font-bold text-lg"
            >

              Learn More

            </a>

          </div>

        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-start"
        >

          <div className="relative w-full max-w-[300px] h-[380px] md:max-w-[600px] md:h-[650px] mx-auto group mt-8 md:mt-0">
            <Image
              src="/Images/hero/varoiusjuices_vera.jpeg"
              alt="Fresh Juice"
              fill
              priority
             className="object-contain rounded-[40px] shadow-2xl group-hover:scale-105 transition duration-700"
            />

          <div className="absolute inset-0 rounded-[40px] bg-green-500/10 blur-3xl -z-10 scale-110" /></div>
        </motion.div>

      </div>

    </section>

  );
}