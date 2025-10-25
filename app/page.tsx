"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { getCart, initializeProducts } from "@/lib/storage"

export default function Home() {
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    initializeProducts()
    const cart = getCart()
    setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0))
  }, [])

  return (
    <>
      <Header cartCount={cartCount} />
      <main className="min-h-screen bg-gradient-to-b from-background to-muted">
        <div className="max-w-7xl mx-auto px-4 py-16">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-4 text-balance">
              Fresh Groceries <span className="text-primary">Delivered</span> to Your Door
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Shop from our wide selection of fresh produce, dairy, and bakery items. Fast delivery, best prices,
              guaranteed freshness.
            </p>
            <Link href="/products">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Start Shopping
              </Button>
            </Link>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-card p-6 rounded-lg border border-border text-center">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">Same-day delivery available in select areas</p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border text-center">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-xl font-semibold mb-2">Fresh Quality</h3>
              <p className="text-muted-foreground">Handpicked fresh produce daily</p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border text-center">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-semibold mb-2">Best Prices</h3>
              <p className="text-muted-foreground">Competitive pricing on all items</p>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-primary to-secondary text-primary-foreground p-12 rounded-lg text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Shop?</h2>
            <p className="mb-6 text-lg">Browse our full selection of fresh groceries</p>
            <Link href="/products">
              <Button
                size="lg"
                variant="outline"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              >
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}
