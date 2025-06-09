"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { products } from "@/lib/products"
import { useCart } from "@/context/cart-context"
import { toast } from "@/components/ui/use-toast"
import { ToastAction } from "@/components/ui/toast"

export default function ProductDetail({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id)
  const [activeImage, setActiveImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState("")
  const { addToCart } = useCart()

  if (!product) {
    return (
      <div className="container mx-auto flex min-h-screen flex-col items-center justify-center px-4 py-16">
        <h1 className="mb-4 text-2xl font-bold">Product not found</h1>
        <Link href="/shop" className="text-zyro-orange hover:underline">
          Back to shop
        </Link>
      </div>
    )
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({
        title: "Please select a size",
        description: "You need to select a size before adding to cart",
        variant: "destructive",
      })
      return
    }

    addToCart(product.id, selectedSize)

    toast({
      title: "Added to cart",
      description: `${product.name} (${selectedSize}) has been added to your cart`,
      action: (
        <ToastAction altText="View Cart" asChild>
          <Link href="/cart">View Cart</Link>
        </ToastAction>
      ),
    })
  }

  return (
    <div className="pt-16">
      <div className="container mx-auto px-4 py-12">
        <Link
          href="/shop"
          className="mb-8 inline-flex items-center text-sm font-medium text-zyro-black hover:text-zyro-orange"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to shop
        </Link>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="overflow-hidden rounded-lg border border-gray-200">
              <Image
                src={product.images[activeImage] || "/placeholder.svg"}
                alt={`${product.name} ${activeImage === 0 ? "front" : "back"}`}
                width={600}
                height={600}
                className="h-auto w-full object-cover"
              />
            </div>

            {/* Thumbnail Navigation */}
            {product.images.length > 1 && (
              <div className="flex space-x-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={`overflow-hidden rounded-md border-2 ${
                      activeImage === index ? "border-zyro-orange" : "border-transparent"
                    }`}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      width={80}
                      height={80}
                      className="h-16 w-16 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-zyro-black">{product.name}</h1>
              <p className="mt-2 text-2xl font-semibold text-zyro-orange">
                {product.currency}
                {product.price}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-zyro-black">Description</h2>
              <p className="text-gray-700">{product.description}</p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-zyro-black">Size</h2>
              <div className="flex flex-wrap gap-2">
                {["S", "M", "L", "XL", "XXL"].map((size) => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? "default" : "outline"}
                    className={
                      selectedSize === size
                        ? "bg-zyro-black text-white hover:bg-zyro-black/90"
                        : "border-zyro-black hover:bg-zyro-black hover:text-white"
                    }
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>

            <Button className="mt-8 w-full bg-zyro-orange text-white hover:bg-zyro-orange/90" onClick={handleAddToCart}>
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

