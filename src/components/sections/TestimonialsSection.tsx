"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Ama Mensah",
    review:
      "Absolutely the freshest juices I have tasted in Accra. The quality is amazing and delivery is always smooth.",
  },

  {
    id: 2,
    name: "Kwame Asante",
    review:
      "FreshBurst has completely changed my morning routine. Healthy, refreshing, and beautifully packaged.",
  },

  {
    id: 3,
    name: "Nana Adwoa",
    review:
      "The Berry Blend is my favorite. You can truly taste the freshness and premium quality.",
  },
];

export default function TestimonialsSection() {

  return (

    <section className="bg-[#081229] py-28 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">

          <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-semibold">

            Testimonials

          </span>

          <h2 className="text-5xl font-black text-white mt-6">

            What Our Customers Say

          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">

            Trusted by juice lovers who value freshness, wellness, and premium quality.

          </p>

        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-10">

          {testimonials.map((testimonial, index) => (

            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-[30px] p-8 backdrop-blur-sm hover:border-green-400 transition"
            >

              {/* Stars */}
              <div className="flex gap-1 text-yellow-400">

                <Star fill="currentColor" size={22} />
                <Star fill="currentColor" size={22} />
                <Star fill="currentColor" size={22} />
                <Star fill="currentColor" size={22} />
                <Star fill="currentColor" size={22} />

              </div>

              {/* Review */}
              <p className="text-gray-300 text-lg leading-relaxed mt-8">

                "{testimonial.review}"

              </p>

              {/* Customer */}
              <div className="mt-8">

                <h3 className="text-white text-2xl font-bold">

                  {testimonial.name}

                </h3>

                <p className="text-green-400 mt-2">
                  Verified Customer
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>

  );
}