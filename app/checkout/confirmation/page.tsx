"use client"

import Link from "next/link"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/context/cart-context"

export default function OrderConfirmation() {
  const router = useRouter()
  const { items } = useCart()
  const [isRedirecting, setIsRedirecting] = useState(false)

  // If someone tries to access this page directly without placing an order, redirect them
  useEffect(() => {
    if (items.length > 0 && !isRedirecting) {
      setIsRedirecting(true)
      router.push("/cart")
    }
  }, [items, router, isRedirecting])

  return (
    <div className="container mx-auto flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-6 text-green-500">
        <CheckCircle size={64} />
      </div>

      <h1 className="mb-4 text-3xl font-bold">Order Confirmed!</h1>

      <p className="mb-2 max-w-md text-gray-600">
        Thank you for your order. We've received your order details and will process it as soon as possible.
      </p>

      <p className="mb-8 max-w-md text-gray-600">
        We'll be in touch with you shortly regarding your order status and shipping details.
      </p>

      <Button asChild className="bg-zyro-orange hover:bg-zyro-orange/90">
        <Link href="/shop">Continue Shopping</Link>
      </Button>
    </div>
  )
}

