"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { products } from "@/lib/products"

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [showEmailForm, setShowEmailForm] = useState(false)
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category)
  }

  const handleNotifyClick = () => {
    setShowEmailForm(true)
  }

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you would send this email to your backend
    console.log("Email submitted:", email)
    setIsSubmitted(true)
    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setShowEmailForm(false)
      setEmail("")
    }, 3000)
  }

  // Determine if we should show products or "coming soon"
  const showProducts = selectedCategory !== "hoodies" && selectedCategory !== "trousers"

  // Filter products based on selected category
  const filteredProducts =
    selectedCategory === "all" ? products : products.filter((product) => product.category === selectedCategory)

  return (
    <div className="pt-16">
      {/* Shop Header */}
      <section className="bg-zyro-black py-20 text-center text-zyro-offwhite">
        <div className="container mx-auto px-4">
          <h1 className="mb-4 text-4xl font-bold tracking-tighter md:text-5xl">
            SHOP <span className="text-zyro-orange">ALL</span>
          </h1>
          <p className="mx-auto max-w-2xl text-zyro-offwhite/80">
            Browse our collection of premium acid-washed streetwear designed for those who live on the edge.
          </p>
        </div>
      </section>

      {/* Product Categories */}
      <section className="bg-zyro-offwhite py-12">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex flex-wrap justify-center gap-4">
            <Button
              variant={selectedCategory === "all" ? "default" : "outline"}
              className={
                selectedCategory === "all"
                  ? "bg-zyro-black text-zyro-offwhite hover:bg-zyro-black/90"
                  : "border-zyro-black text-zyro-black hover:bg-zyro-black hover:text-zyro-offwhite"
              }
              onClick={() => handleCategoryClick("all")}
            >
              All Products
            </Button>
            <Button
              variant={selectedCategory === "tshirts" ? "default" : "outline"}
              className={
                selectedCategory === "tshirts"
                  ? "bg-zyro-black text-zyro-offwhite hover:bg-zyro-black/90"
                  : "border-zyro-black text-zyro-black hover:bg-zyro-black hover:text-zyro-offwhite"
              }
              onClick={() => handleCategoryClick("tshirts")}
            >
              T-Shirts
            </Button>
            <Button
              variant={selectedCategory === "hoodies" ? "default" : "outline"}
              className={
                selectedCategory === "hoodies"
                  ? "bg-zyro-black text-zyro-offwhite hover:bg-zyro-black/90"
                  : "border-zyro-black text-zyro-black hover:bg-zyro-black hover:text-zyro-offwhite"
              }
              onClick={() => handleCategoryClick("hoodies")}
            >
              Hoodies
            </Button>
            <Button
              variant={selectedCategory === "trousers" ? "default" : "outline"}
              className={
                selectedCategory === "trousers"
                  ? "bg-zyro-black text-zyro-offwhite hover:bg-zyro-black/90"
                  : "border-zyro-black text-zyro-black hover:bg-zyro-black hover:text-zyro-offwhite"
              }
              onClick={() => handleCategoryClick("trousers")}
            >
              Trousers
            </Button>
          </div>

          {/* Products Grid or Coming Soon Message */}
          {showProducts ? (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <Link key={product.id} href={`/shop/${product.id}`} className="product-card group">
                  <div className="overflow-hidden">
                    <Image
                      src={product.images[0] || "/placeholder.svg"}
                      alt={product.name}
                      width={500}
                      height={500}
                      className="product-image"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="mb-1 text-lg font-medium text-zyro-black">{product.name}</h3>
                    <p className="text-zyro-orange">৳{product.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex h-64 flex-col items-center justify-center rounded-lg border-2 border-dashed border-zyro-black/20 bg-zyro-offwhite p-12 text-center">
              <h3 className="mb-2 text-3xl font-bold text-zyro-black">
                COMING <span className="text-zyro-orange">SOON</span>
              </h3>
              <p className="text-zyro-black/70">We're working on our new collection. Check back later for updates!</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Collection Banner with plain orange background */}
      <section className="bg-zyro-orange py-20">
        <div className="container mx-auto px-4 text-center text-zyro-offwhite">
          <h2 className="mb-6 text-3xl font-bold tracking-tighter md:text-4xl">NEW COLLECTION DROPPING SOON</h2>
          <p className="mx-auto mb-8 max-w-2xl">
            Be the first to know when our limited edition summer collection launches.
          </p>

          {!showEmailForm && !isSubmitted ? (
            <Button className="bg-zyro-black hover:bg-zyro-black/90" onClick={handleNotifyClick}>
              GET NOTIFIED
            </Button>
          ) : isSubmitted ? (
            <div className="mx-auto max-w-md rounded-md bg-green-600 p-4 text-white">
              <p>Thank you! We'll notify you when our new collection drops.</p>
            </div>
          ) : (
            <div className="mx-auto max-w-md rounded-md bg-zyro-black/80 p-6 shadow-lg">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-bold">Get Notified</h3>
                <button
                  onClick={() => setShowEmailForm(false)}
                  className="text-zyro-offwhite/70 hover:text-zyro-orange"
                >
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleEmailSubmit} className="flex flex-col space-y-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="rounded-md border border-zyro-offwhite/20 bg-transparent px-4 py-2 text-zyro-offwhite placeholder:text-zyro-offwhite/50 focus:border-zyro-orange focus:outline-none"
                />
                <Button type="submit" className="bg-zyro-black hover:bg-zyro-black/90">
                  NOTIFY ME
                </Button>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

