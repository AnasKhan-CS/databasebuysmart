"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { getOrders, getProducts, getCart } from "@/lib/storage"
import type { Order, Product } from "@/lib/types"

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("")
  const [order, setOrder] = useState<Order | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [cartCount, setCartCount] = useState(0)
  const [searched, setSearched] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearched(true)

    const orders = getOrders()
    const foundOrder = orders.find((o) => o.id === orderNumber.toUpperCase())
    setOrder(foundOrder || null)

    if (foundOrder) {
      const allProducts = getProducts()
      setProducts(allProducts)
    }

    const cart = getCart()
    setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "processing":
        return "bg-blue-100 text-blue-800"
      case "shipped":
        return "bg-purple-100 text-purple-800"
      case "delivered":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <>
      <Header cartCount={cartCount} />
      <main className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold mb-2">Track Your Order</h1>
          <p className="text-muted-foreground mb-8">Enter your order number to check delivery status</p>

          <Card className="p-8 mb-8">
            <form onSubmit={handleSearch} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Order Number</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    placeholder="e.g., GRO-00001"
                    className="flex-1 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Search
                  </Button>
                </div>
              </div>
            </form>
          </Card>

          {searched && !order && (
            <Card className="p-8 text-center">
              <p className="text-lg text-muted-foreground mb-4">Order not found</p>
              <p className="text-sm text-muted-foreground">Please check your order number and try again</p>
            </Card>
          )}

          {order && (
            <Card className="p-8 space-y-6">
              <div className="bg-primary/10 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">Order Number</p>
                <p className="text-2xl font-bold text-primary">{order.id}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h2 className="font-semibold text-lg mb-4">Order Status</h2>
                  <div className={`inline-block px-4 py-2 rounded-full font-semibold ${getStatusColor(order.status)}`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </div>
                  <div className="mt-4 space-y-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">Order Date:</span>{" "}
                      {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Total Amount:</span>{" "}
                      <span className="font-semibold">${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="font-semibold text-lg mb-4">Delivery Address</h2>
                  <div className="space-y-1 text-sm">
                    <div>{order.customerName}</div>
                    <div>{order.address}</div>
                    <div>
                      {order.city}, {order.zipCode}
                    </div>
                    <div>{order.customerPhone}</div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <h2 className="font-semibold text-lg mb-4">Items in Order</h2>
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
              </div>
            </Card>
          )}

          <div className="mt-8 flex gap-4 justify-center">
            <Link href="/products">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Continue Shopping</Button>
            </Link>
            <Link href="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}
