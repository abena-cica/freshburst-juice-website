"use client";

import Image from "next/image";
import { products } from "@/lib/products";
import { useCart } from "@/context/CartContext";

export default function ProductsSection() {

  const { addToCart } = useCart();

  return (

    <section
      id="products"
      className="py-20 px-4 sm:px-6 bg-[#081229] text-white"
    >

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">

          <h2 className="text-4xl md:text-5xl font-bold">
            Our Fresh Juices
          </h2>

          <p className="text-gray-300 mt-4 text-base md:text-lg max-w-2xl mx-auto">
            Healthy. Fresh. Natural. Made daily with premium fruits and vegetables.
          </p>

        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {products.map((product) => (

            <div
            
  key={product.id}

  className="group bg-[#0F172A]/90 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 shadow-2xl hover:shadow-green-500/20 hover:border-green-400 hover:-translate-y-3 transition-all duration-500"
>
              {/* Product Image */}
              <div className="relative h-[280px] sm:h-[320px] w-full">

                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                />

              </div>

              {/* Product Content */}
              <div className="p-6">

                <h3 className="text-2xl font-bold mb-2">
                  {product.name}
                </h3>

                <p className="text-gray-300 mb-4">
                  {product.description}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                  <span className="text-2xl font-bold text-green-400">
                    GH₵ {product.price}
                  </span>

                  {/* Add To Cart Button */}
                  <button
  onClick={() => addToCart(product)}
  className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 px-5 py-3 rounded-full font-bold transition-all duration-300 shadow-lg hover:shadow-green-500/40 hover:scale-105"
>
  Add to Cart
</button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>

  );
}