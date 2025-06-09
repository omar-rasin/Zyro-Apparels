"use client"
import Image from "next/image"
import Link from "next/link"
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart()

  if (items.length === 0) {
    return (
      <div className="container mx-auto flex min-h-screen flex-col items-center justify-center px-4 py-16">
        <h1 className="mb-4 text-2xl font-bold">Your cart is empty</h1>
        <p className="mb-8 text-gray-600">Looks like you haven't added any items to your cart yet.</p>
        <Button asChild className="bg-zyro-orange hover:bg-zyro-orange/90">
          <Link href="/shop">Continue Shopping</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-24">
      <h1 className="mb-8 text-3xl font-bold">Your Cart</h1>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          {/* Cart Items */}
          <div className="rounded-lg border border-gray-200">
            <div className="grid grid-cols-12 gap-4 border-b border-gray-200 bg-gray-50 p-4 text-sm font-medium text-gray-500">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-center">Total</div>
            </div>

            {items.map((item) => (
              <div key={`${item.id}-${item.size}`} className="grid grid-cols-12 gap-4 border-b border-gray-200 p-4">
                <div className="col-span-6 flex items-center space-x-4">
                  <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      width={64}
                      height={64}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-gray-900">
                      <Link href={`/shop/${item.id}`} className="hover:text-zyro-orange">
                        {item.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">Size: {item.size}</p>
                    <button
                      onClick={() => removeFromCart(item.id, item.size)}
                      className="mt-1 flex items-center text-sm text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="mr-1 h-4 w-4" />
                      Remove
                    </button>
                  </div>
                </div>

                <div className="col-span-2 flex items-center justify-center">
                  <span className="text-gray-900">
                    {item.currency}
                    {item.price}
                  </span>
                </div>

                <div className="col-span-2 flex items-center justify-center">
                  <div className="flex items-center rounded-md border border-gray-200">
                    <button
                      onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="flex h-8 w-8 items-center justify-center border-r border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="flex h-8 w-8 items-center justify-center text-gray-900">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                      className="flex h-8 w-8 items-center justify-center border-l border-gray-200 text-gray-600 hover:bg-gray-50"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                <div className="col-span-2 flex items-center justify-center font-medium text-gray-900">
                  {item.currency}
                  {item.price * item.quantity}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
          <h2 className="mb-4 text-lg font-medium text-gray-900">Order Summary</h2>

          <div className="mb-4 space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal ({totalItems} items)</span>
              <span>৳{totalPrice}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
          </div>

          <div className="mb-6 border-t border-gray-200 pt-4">
            <div className="flex justify-between text-base font-medium text-gray-900">
              <span>Total</span>
              <span>৳{totalPrice}</span>
            </div>
          </div>

          <Button asChild className="w-full bg-zyro-orange hover:bg-zyro-orange/90">
            <Link href="/checkout" className="flex items-center justify-center">
              Proceed to Checkout
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <div className="mt-4 text-center">
            <Link href="/shop" className="text-sm text-gray-600 hover:text-zyro-orange">
              or Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

