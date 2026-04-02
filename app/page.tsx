"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronDown } from "lucide-react"
import { products } from "@/lib/products"

export default function Home() {
  const featuredRef = useRef<HTMLDivElement>(null)

  const scrollToFeatured = () => {
    featuredRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  // Get the first 3 products for featured section
  const featuredProducts = products.slice(0, 3)

  return (
    <div className="flex flex-col">
      {/* Hero Section with #E7E0D3 background */}
      <section className="relative flex h-screen items-center justify-center bg-[#E7E0D3]">
        <div className="container relative z-10 mx-auto flex flex-col items-center justify-center px-4 text-center">
          {/* Large centered logo */}
          <div className="w-full max-w-xl">
            <Image
              src="/images/logo-transparent.png"
              alt="NOCTRA"
              width={800}
              height={267}
              className="h-auto w-full"
              priority
            />
          </div>

          {/* Discover button positioned left of center */}
          <div className="absolute bottom-10 left-[calc(50%-50px)] animate-bounce">
            <button
              onClick={scrollToFeatured}
              className="flex flex-col items-center text-noctra-black/70 transition-colors hover:text-noctra-orange"
              aria-label="Scroll down"
            >
              <span className="mb-2 text-xs uppercase tracking-wider">Discover</span>
              <ChevronDown className="h-6 w-6" />
            </button>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section ref={featuredRef} className="bg-noctra-offwhite py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tighter text-noctra-black md:text-4xl">
            FEATURED COLLECTION
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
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
                  <h3 className="mb-1 text-lg font-medium text-noctra-black">{product.name}</h3>
                  <p className="text-noctra-orange">৳{product.price}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button
              asChild
              variant="outline"
              className="border-noctra-black px-8 text-noctra-black hover:bg-noctra-black hover:text-noctra-offwhite"
            >
              <Link href="/shop">
                VIEW ALL PRODUCTS <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Brand Statement */}
      <section className="bg-noctra-orange py-20 text-noctra-offwhite">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-3xl font-bold tracking-tighter md:text-5xl">WEAR THE ATTITUDE</h2>
          <p className="mx-auto max-w-2xl text-lg">
            Our acid-washed designs are more than just clothing—they're a statement. Each piece is crafted to embody the
            spirit of urban culture and individual expression.
          </p>
        </div>
      </section>

      {/* Instagram Feed */}
      <section className="bg-noctra-offwhite py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-2 text-center text-3xl font-bold tracking-tighter text-noctra-black md:text-4xl">
            #NOCTRASTYLE
          </h2>
          <p className="mb-12 text-center text-noctra-black/70">Follow us on Instagram for daily inspiration</p>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {instagramPosts.map((post, index) => (
              <Link key={index} href="#" className="overflow-hidden">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={`Instagram post ${index + 1}`}
                  width={400}
                  height={400}
                  className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

const instagramPosts = [
  { image: "/placeholder.svg?height=400&width=400" },
  { image: "/placeholder.svg?height=400&width=400" },
  { image: "/placeholder.svg?height=400&width=400" },
  { image: "/placeholder.svg?height=400&width=400" },
]
