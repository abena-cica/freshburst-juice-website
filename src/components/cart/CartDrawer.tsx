"use client";

import Image from "next/image";
import { X, Minus, Plus, Trash2 } from "lucide-react";

import { useCart } from "@/context/CartContext";

export default function CartDrawer() {

  const {
    items,
    removeFromCart,
    updateQuantity,
    totalPrice,
    isOpen,
    setIsOpen,
  } = useCart();

  return (
    <>

      {/* Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 z-40"
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[450px] bg-[#0F172A] text-white z-50 shadow-2xl transition-transform duration-300 overflow-y-auto ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">

          <h2 className="text-3xl font-bold">
            Your Cart
          </h2>

          <button onClick={() => setIsOpen(false)}>
            <X size={30} />
          </button>

        </div>

        {/* Empty Cart */}
        {items.length === 0 && (

          <div className="flex items-center justify-center h-[70vh] text-gray-400 text-lg">
            Your cart is empty
          </div>

        )}

        {/* Cart Items */}
        <div className="p-6 space-y-6">

          {items.map((item) => (

            <div
              key={item.product.id}
              className="flex gap-4 bg-white/5 p-4 rounded-2xl"
            >

              {/* Product Image */}
              <div className="relative w-24 h-24 rounded-xl overflow-hidden">

                <Image
                  src={item.product.image}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                />

              </div>

              {/* Product Info */}
              <div className="flex-1">

                <h3 className="text-xl font-bold">
                  {item.product.name}
                </h3>

                <p className="text-green-400 mt-1">
                  GH₵ {item.product.price}
                </p>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 mt-4">

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.product.id,
                        item.quantity - 1
                      )
                    }
                    className="bg-white/10 p-2 rounded-full"
                  >
                    <Minus size={18} />
                  </button>

                  <span className="font-bold text-lg">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.product.id,
                        item.quantity + 1
                      )
                    }
                    className="bg-white/10 p-2 rounded-full"
                  >
                    <Plus size={18} />
                  </button>

                </div>

              </div>

              {/* Remove Button */}
              <button
                onClick={() =>
                  removeFromCart(item.product.id)
                }
                className="text-red-400"
              >
                <Trash2 size={22} />
              </button>

            </div>

          ))}

        </div>

        {/* Footer */}
        {items.length > 0 && (

          <div className="border-t border-white/10 p-6">

            <div className="flex items-center justify-between text-2xl font-bold">

              <span>Total</span>

              <span className="text-green-400">
                GH₵ {totalPrice}
              </span>

            </div>

            <a
              href={`https://wa.me/233534020740?text=${encodeURIComponent(
                `Hello FreshBurst Juices! 

I would like to place an order:

${items
  .map(
    (item) =>
      `• ${item.product.name} x${item.quantity} — GH₵ ${
        item.product.price * item.quantity
      }`
  )
  .join("\n")}

Total: GH₵ ${totalPrice}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full mt-6 bg-green-500 hover:bg-green-600 transition py-4 rounded-2xl text-lg font-bold text-center"
            >
              Checkout on WhatsApp
            </a>

          </div>

        )}

      </div>

    </>
  );
}