"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { products } from "@/lib/products"

type CartItem = {
  id: string
  name: string
  price: number
  currency: string
  image: string
  quantity: number
  size: string
}

type CartContextType = {
  items: CartItem[]
  addToCart: (id: string, size: string) => void
  removeFromCart: (id: string, size: string) => void
  updateQuantity: (id: string, size: string, quantity: number) => void
  clearCart: () => void
  totalItems: number
  totalPrice: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  // Load cart from localStorage on initial render
  useEffect(() => {
    const savedCart = localStorage.getItem("noctra-cart")
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart))
      } catch (error) {
        console.error("Failed to parse saved cart:", error)
      }
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("noctra-cart", JSON.stringify(items))
  }, [items])

  const addToCart = (id: string, size: string) => {
    const product = products.find((p) => p.id === id)
    if (!product) return

    setItems((prevItems) => {
      // Check if this product with this size already exists in cart
      const existingItemIndex = prevItems.findIndex((item) => item.id === id && item.size === size)

      if (existingItemIndex >= 0) {
        // If it exists, increase quantity
        const updatedItems = [...prevItems]
        updatedItems[existingItemIndex].quantity += 1
        return updatedItems
      } else {
        // If it doesn't exist, add new item
        return [
          ...prevItems,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            currency: product.currency || "BDT",
            image: product.images[0],
            quantity: 1,
            size,
          },
        ]
      }
    })
  }

  const removeFromCart = (id: string, size: string) => {
    setItems((prevItems) => prevItems.filter((item) => !(item.id === id && item.size === size)))
  }

  const updateQuantity = (id: string, size: string, quantity: number) => {
    if (quantity < 1) return

    setItems((prevItems) =>
      prevItems.map((item) => (item.id === id && item.size === size ? { ...item, quantity } : item)),
    )
  }

  const clearCart = () => {
    setItems([])
  }

  const totalItems = items.reduce((total, item) => total + item.quantity, 0)

  const totalPrice = items.reduce((total, item) => total + item.price * item.quantity, 0)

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
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
