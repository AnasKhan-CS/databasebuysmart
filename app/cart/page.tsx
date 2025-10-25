"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { getCart, getProducts, saveCart } from "@/lib/storage"
import type { CartItem, Product } from "@/lib/types"
import { Trash2 } from "lucide-react"

export default function CartPage() {
  const router = useRouter()
  const [cartItems, setCartItems] = useState<(CartItem & { product?: Product })[]>([])
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const cart = getCart()
    const products = getProducts()
    const enrichedCart = cart.map((item) => ({
      ...item,
      product: products.find((p) => p.id === item.productId),
    }))
    setCartItems(enrichedCart)
    setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0))
  }, [])

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    const cart = getCart()
    const item = cart.find((i) => i.productId === productId)
    if (item) {
      if (quantity <= 0) {
        const index = cart.indexOf(item)
        cart.splice(index, 1)
      } else {
        item.quantity = quantity
      }
      saveCart(cart)
      const products = getProducts()
      const enrichedCart = cart.map((item) => ({
        ...item,
        product: products.find((p) => p.id === item.productId),
      }))
      setCartItems(enrichedCart)
      setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0))
    }
  }

  const handleRemoveItem = (productId: string) => {
    handleUpdateQuantity(productId, 0)
  }

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (cartItems.length === 0) {
    return (
      <>
        <Header cartCount={cartCount} />
        <main className="min-h-screen bg-background">
          <div className="max-w-7xl mx-auto px-4 py-16 text-center">
            <h1 className="text-4xl font-bold mb-4">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-8">Start shopping to add items to your cart</p>
            <Link href="/products">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Continue Shopping</Button>
            </Link>
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Header cartCount={cartCount} />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.productId} className="p-4 flex gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{item.product?.name}</h3>
                      <p className="text-muted-foreground">${item.price.toFixed(2)} each</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                        >
                          −
                        </Button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                        >
                          +
                        </Button>
                      </div>
                      <span className="font-semibold w-20 text-right">${(item.price * item.quantity).toFixed(2)}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveItem(item.productId)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="p-6 sticky top-24">
                <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>$5.00</span>
                  </div>
                  <div className="border-t pt-4 flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">${(total + 5).toFixed(2)}</span>
                  </div>
                </div>
                <Button
                  onClick={() => router.push("/checkout")}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Proceed to Checkout
                </Button>
                <Link href="/products">
                  <Button variant="outline" className="w-full mt-2 bg-transparent">
                    Continue Shopping
                  </Button>
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
