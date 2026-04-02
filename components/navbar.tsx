"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, ShoppingBag } from "lucide-react"
import { cn } from "@/lib/utils"
import { useCart } from "@/context/cart-context"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { totalItems } = useCart()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled ? "bg-noctra-black bg-opacity-90 backdrop-blur-sm" : "bg-transparent",
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-2xl font-bold tracking-tighter text-noctra-orange">
          NOCTRA
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden space-x-8 md:flex">
          <NavLink href="/">HOME</NavLink>
          <NavLink href="/shop">SHOP</NavLink>
          <NavLink href="/about">ABOUT</NavLink>
          <NavLink href="/contact">CONTACT</NavLink>
        </nav>

        {/* Cart Icon */}
        <div className="flex items-center">
          <Link
            href="/cart"
            className={`relative mr-4 ${isScrolled ? "text-noctra-offwhite" : "text-noctra-black"} hover:text-noctra-orange`}
          >
            <ShoppingBag size={24} />
            {totalItems > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-noctra-orange text-xs font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile Menu Button */}
          <button
            className={`${isScrolled ? "text-noctra-offwhite" : "text-noctra-black"} md:hidden`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="absolute w-full bg-noctra-black bg-opacity-95 py-4 md:hidden">
          <div className="flex flex-col space-y-4 px-4">
            <MobileNavLink href="/" onClick={() => setIsOpen(false)}>
              HOME
            </MobileNavLink>
            <MobileNavLink href="/shop" onClick={() => setIsOpen(false)}>
              SHOP
            </MobileNavLink>
            <MobileNavLink href="/about" onClick={() => setIsOpen(false)}>
              ABOUT
            </MobileNavLink>
            <MobileNavLink href="/contact" onClick={() => setIsOpen(false)}>
              CONTACT
            </MobileNavLink>
            <MobileNavLink href="/cart" onClick={() => setIsOpen(false)}>
              CART ({totalItems})
            </MobileNavLink>
          </div>
        </div>
      )}
    </header>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="relative text-sm font-medium tracking-wider text-noctra-orange transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-noctra-orange after:transition-all after:duration-300 hover:text-noctra-orange/80 hover:after:w-full"
    >
      {children}
    </Link>
  )
}

function MobileNavLink({
  href,
  onClick,
  children,
}: {
  href: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block text-sm font-medium tracking-wider text-noctra-orange transition-colors hover:text-noctra-orange/80"
    >
      {children}
    </Link>
  )
}
