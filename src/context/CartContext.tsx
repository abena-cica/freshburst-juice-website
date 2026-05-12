"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useState,
} from "react";

import {
  CartItem,
  CartContextType,
  Product,
} from "../types";

type CartAction =
  | { type: "ADD_ITEM"; product: Product }
  | { type: "REMOVE_ITEM"; productId: string }
  | {
      type: "UPDATE_QUANTITY";
      productId: string;
      quantity: number;
    }
  | { type: "CLEAR_CART" };

function cartReducer(
  state: CartItem[],
  action: CartAction
): CartItem[] {

  switch (action.type) {

    case "ADD_ITEM": {

      const existing = state.find(
        (i) => i.product.id === action.product.id
      );

      if (existing) {

        return state.map((i) =>
          i.product.id === action.product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );

      }

      return [
        ...state,
        { product: action.product, quantity: 1 },
      ];
    }

    case "REMOVE_ITEM":

      return state.filter(
        (i) => i.product.id !== action.productId
      );

    case "UPDATE_QUANTITY":

      if (action.quantity <= 0) {

        return state.filter(
          (i) => i.product.id !== action.productId
        );

      }

      return state.map((i) =>
        i.product.id === action.productId
          ? { ...i, quantity: action.quantity }
          : i
      );

    case "CLEAR_CART":

      return [];

    default:

      return state;
  }
}

const CartContext =
  createContext<CartContextType | null>(null);

export function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  const [items, dispatch] = useReducer(
    cartReducer,
    []
  );

  const [isOpen, setIsOpen] = useState(false);

  const addToCart = (product: Product) => {

    dispatch({
      type: "ADD_ITEM",
      product,
    });

    setIsOpen(true);
  };

  const removeFromCart = (
    productId: string
  ) => {

    dispatch({
      type: "REMOVE_ITEM",
      productId,
    });

  };

  const updateQuantity = (
    productId: string,
    quantity: number
  ) => {

    dispatch({
      type: "UPDATE_QUANTITY",
      productId,
      quantity,
    });

  };

  const clearCart = () => {

    dispatch({
      type: "CLEAR_CART",
    });

  };

  const totalItems = items.reduce(
    (sum, i) => sum + i.quantity,
    0
  );

  const totalPrice = items.reduce(
    (sum, i) =>
      sum + i.product.price * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isOpen,
        setIsOpen,
      }}
    >

      {children}

    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {

  const ctx = useContext(CartContext);

  if (!ctx)
    throw new Error(
      "useCart must be used within CartProvider"
    );

  return ctx;
}