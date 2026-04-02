import Link from "next/link"
import { Instagram } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-noctra-black py-12 text-noctra-offwhite">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-tighter text-noctra-orange">NOCTRA</h3>
            <p className="text-sm text-noctra-offwhite/80">Modern streetwear for the bold and fearless.</p>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop" className="text-noctra-offwhite/70 transition-colors hover:text-noctra-orange">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-noctra-offwhite/70 transition-colors hover:text-noctra-orange">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-noctra-offwhite/70 transition-colors hover:text-noctra-orange">
                  Best Sellers
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider">Connect</h4>
            <div className="flex space-x-4">
              <Link
                href="https://www.instagram.com/zyroapparels/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-noctra-offwhite/70 transition-colors hover:text-noctra-orange"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </Link>
            </div>
            <p className="text-sm text-noctra-offwhite/80">Follow us on Instagram for exclusive updates.</p>
          </div>
        </div>

        <div className="mt-12 border-t border-noctra-offwhite/10 pt-8 text-center text-xs text-noctra-offwhite/60">
          <p>© {new Date().getFullYear()} NOCTRA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
