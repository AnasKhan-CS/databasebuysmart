"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  cartCount: number
}

export function Header({ cartCount }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-primary to-secondary text-primary-foreground sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="text-2xl font-bold">🛒 GroceryHub</div>
        </Link>

        <nav className="hidden md:flex gap-6">
          <Link href="/" className="hover:opacity-80 transition">
            Home
          </Link>
          <Link href="/products" className="hover:opacity-80 transition">
            Products
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/track-order">
            <Button variant="outline" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              Track Order
            </Button>
          </Link>
          <Link href="/cart">
            <Button
              variant="outline"
              className="relative bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>
          <Link href="/admin">
            <Button variant="outline" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              Admin
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
