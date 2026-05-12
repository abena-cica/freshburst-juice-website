"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How fresh are the juices?",
    answer:
      "All our juices are freshly prepared daily using natural fruits and vegetables.",
  },

  {
    question: "Do you offer delivery?",
    answer:
      "Yes, we deliver across selected areas in Ghana quickly and safely.",
  },

  {
    question: "How do I place an order?",
    answer:
      "You can place an order directly through WhatsApp or use the shopping cart checkout.",
  },

  {
    question: "Are the juices 100% natural?",
    answer:
      "Absolutely. We use fresh ingredients with no artificial additives or preservatives.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="bg-black text-white py-24 px-6"
    >
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="text-orange-400 uppercase tracking-[5px] font-semibold">
            FAQ
          </p>

          <h2 className="text-5xl font-extrabold mt-4">
            Frequently Asked Questions
          </h2>

        </div>

        {/* FAQ Items */}
        <div className="space-y-6">

          {faqs.map((faq, index) => (

            <div
              key={index}
              className="bg-white/10 border border-white/10 rounded-3xl overflow-hidden"
            >

              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >

                <span className="text-xl font-semibold">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />

              </button>

              {/* Answer */}
              {openIndex === index && (

                <div className="px-6 pb-6 text-gray-300 leading-relaxed">

                  {faq.answer}

                </div>

              )}

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}