"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutSection() {

  return (

    <section
      id="about"
      className="bg-[#0F172A] py-28 px-6 overflow-hidden"
    >

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">

        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative"
        >

          <div className="relative h-[500px] rounded-[40px] overflow-hidden border border-white/10">

            <Image
              src="/Images/hero/varoiusjuices_vera.jpeg"
              alt="Fresh Juices"
              fill
              className="object-cover"
            />

          </div>

          {/* Glow Effect */}
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-green-500/20 blur-[100px]" />

        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

        {/* Center Badge */}
<div className="md:col-span-2 flex justify-center mb-6">

  <span className="inline-block bg-green-500/20 text-green-400 px-10 py-5 rounded-full text-3xl font-extrabold shadow-lg shadow-green-500/20 text-center">

    About TerraVee

  </span>

</div>

          <h2 className="text-5xl font-black text-white leading-tight mt-8">

            Crafted For Healthy Living

          </h2>

          <p className="text-gray-300 text-lg leading-relaxed mt-8">

            At TerraVee, we believe wellness starts with what you drink.
            Our juices are carefully handcrafted using fresh fruits and vegetables,
            blended daily to deliver natural taste, nutrients, and energy.

          </p>

          <p className="text-gray-400 text-lg leading-relaxed mt-6">

            Every bottle is made with love, freshness, and premium quality
            ingredients to help you feel refreshed, energized, and healthier every day.

          </p>

          {/* Features */}
          <div className="grid sm:grid-cols-2 gap-6 mt-12">

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

              <h3 className="text-white text-xl font-bold">
                100% Natural
              </h3>

              <p className="text-gray-400 mt-3">
                No preservatives or artificial ingredients.
              </p>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

              <h3 className="text-white text-xl font-bold">
                Fresh Daily
              </h3>

              <p className="text-gray-400 mt-3">
                Juices prepared fresh every single day.
              </p>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

              <h3 className="text-white text-xl font-bold">
                Premium Quality
              </h3>

              <p className="text-gray-400 mt-3">
                Carefully selected fruits and vegetables.
              </p>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

              <h3 className="text-white text-xl font-bold">
                Healthy Lifestyle
              </h3>

              <p className="text-gray-400 mt-3">
                Designed to support wellness and vitality.
              </p>

            </div>

          </div>

        </motion.div>

      </div>

    </section>

  );
}