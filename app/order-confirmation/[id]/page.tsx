"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { getOrders, getProducts, getCart } from "@/lib/storage"
import type { Order, Product } from "@/lib/types"

export default function OrderConfirmationPage() {
  const params = useParams()
  const [order, setOrder] = useState<Order | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [cartCount, setCartCount] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadOrder = async () => {
      try {
        const orderId = params?.id as string
        console.log("[v0] Looking for order ID:", orderId)

        const orders = getOrders()
        console.log("[v0] All orders:", orders)

        const foundOrder = orders.find((o) => o.id === orderId)
        console.log("[v0] Found order:", foundOrder)

        setOrder(foundOrder || null)

        const allProducts = getProducts()
        setProducts(allProducts)

        const cart = getCart()
        setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0))
      } catch (error) {
        console.error("[v0] Error loading order:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadOrder()
  }, [params?.id])

  if (isLoading) {
    return (
      <>
        <Header cartCount={cartCount} />
        <main className="min-h-screen bg-background">
          <div className="max-w-7xl mx-auto px-4 py-16 text-center">
            <p className="text-lg">Loading your order...</p>
          </div>
        </main>
      </>
    )
  }

  if (!order) {
    return (
      <>
        <Header cartCount={cartCount} />
        <main className="min-h-screen bg-background">
          <div className="max-w-7xl mx-auto px-4 py-16 text-center">
            <h1 className="text-4xl font-bold mb-4">Order Not Found</h1>
            <p className="text-muted-foreground mb-6">We couldn't find your order. Please check your order number.</p>
            <div className="flex gap-4 justify-center">
              <Link href="/products">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Continue Shopping</Button>
              </Link>
              <Link href="/track-order">
                <Button variant="outline">Track Order</Button>
              </Link>
            </div>
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Header cartCount={cartCount} />
      <main className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto px-4 py-16">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">✅</div>
            <h1 className="text-4xl font-bold mb-2">Order Confirmed!</h1>
            <p className="text-muted-foreground text-lg">Thank you for your purchase</p>
          </div>

          <Card className="p-8 mb-8 border-2 border-primary">
            <div className="bg-primary/10 p-4 rounded-lg mb-6">
              <p className="text-sm text-muted-foreground">Your Order Number</p>
              <p className="text-3xl font-bold text-primary">{order.id}</p>
              <p className="text-xs text-muted-foreground mt-2">Save this number to track your delivery</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h2 className="font-semibold text-lg mb-4">Order Details</h2>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Date:</span>{" "}
                    {new Date(order.createdAt).toLocaleDateString()}
                  </div>
                  <div>
                    <span className="text-muted-foreground">Status:</span>{" "}
                    <span className="capitalize font-semibold text-primary">{order.status}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Estimated Delivery:</span> 30-45 minutes
                  </div>
                </div>
              </div>
              <div>
                <h2 className="font-semibold text-lg mb-4">Shipping To</h2>
                <div className="space-y-1 text-sm">
                  <div>{order.customerName}</div>
                  <div>{order.address}</div>
                  <div>
                    {order.city}, {order.zipCode}
                  </div>
                  <div>{order.customerEmail}</div>
                  <div>{order.customerPhone}</div>
                </div>
              </div>
            </div>

            <div className="border-t pt-8">
              <h2 className="font-semibold text-lg mb-4">Items Ordered</h2>
              <div className="space-y-3">
                {order.items.map((item) => {
                  const product = products.find((p) => p.id === item.productId)
                  return (
                    <div key={item.productId} className="flex justify-between text-sm">
                      <span>
                        {product?.name} x{item.quantity}
                      </span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  )
                })}
              </div>
              <div className="border-t mt-4 pt-4 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-primary">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </Card>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/products">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Continue Shopping</Button>
            </Link>
            <Link href="/track-order">
              <Button variant="outline">Track Your Order</Button>
            </Link>
            <Link href="/admin">
              <Button variant="outline">Admin Panel</Button>
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}
