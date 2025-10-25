"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/client"
import { LogOut, ChevronDown, ArrowLeft } from "lucide-react"

interface OrderItem {
  id: string
  order_id: string
  product_id: string
  product_name: string
  price: number
  quantity: number
}

interface Order {
  id: string
  customer_name: string
  customer_email: string
  customer_phone: string
  address: string
  city: string
  zip_code: string
  total: number
  status: "pending" | "processing" | "shipped" | "delivered"
  created_at: string
  order_items?: OrderItem[]
}

export default function AdminDashboardPage() {
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("admin_authenticated")
    if (!isAuthenticated) {
      router.push("/admin")
      return
    }

    fetchOrders()
  }, [router])

  const fetchOrders = async () => {
    try {
      const supabase = createClient()

      const { data: ordersData, error: ordersError } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false })

      if (ordersError) throw ordersError

      // Fetch order items for each order
      const ordersWithItems = await Promise.all(
        (ordersData || []).map(async (order) => {
          const { data: itemsData } = await supabase.from("order_items").select("*").eq("order_id", order.id)

          return {
            ...order,
            order_items: itemsData || [],
          }
        }),
      )

      setOrders(ordersWithItems)
      setIsLoading(false)
    } catch (error) {
      console.error("Error fetching orders:", error)
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("admin_authenticated")
    router.push("/admin")
  }

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      const supabase = createClient()

      const { error } = await supabase.from("orders").update({ status: newStatus }).eq("id", orderId)

      if (error) throw error

      // Refresh orders
      fetchOrders()
    } catch (error) {
      console.error("Error updating order status:", error)
      alert("Error updating order status")
    }
  }

  const stats = {
    totalOrders: orders.length,
    pendingOrders: orders.filter((o) => o.status === "pending").length,
    totalRevenue: orders.reduce((sum, o) => sum + o.total, 0),
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-secondary text-primary-foreground sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="outline" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Store
              </Button>
            </Link>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 border-l-4 border-l-primary">
            <div className="text-muted-foreground text-sm mb-1">Total Orders</div>
            <div className="text-4xl font-bold">{stats.totalOrders}</div>
          </Card>
          <Card className="p-6 border-l-4 border-l-secondary">
            <div className="text-muted-foreground text-sm mb-1">Pending Orders</div>
            <div className="text-4xl font-bold text-secondary">{stats.pendingOrders}</div>
          </Card>
          <Card className="p-6 border-l-4 border-l-primary">
            <div className="text-muted-foreground text-sm mb-1">Total Revenue</div>
            <div className="text-4xl font-bold">${stats.totalRevenue.toFixed(2)}</div>
          </Card>
        </div>

        {/* Orders */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-6">Orders</h2>

          {orders.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No orders yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="border border-border rounded-lg overflow-hidden">
                  {/* Order Header */}
                  <button
                    onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                    className="w-full p-4 hover:bg-muted transition flex items-center justify-between"
                  >
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-4">
                        <div>
                          <div className="font-semibold">{order.id}</div>
                          <div className="text-sm text-muted-foreground">{order.customer_name}</div>
                        </div>
                        <div className="hidden md:block">
                          <div className="text-sm text-muted-foreground">Email</div>
                          <div className="font-medium">{order.customer_email}</div>
                        </div>
                        <div className="hidden md:block">
                          <div className="text-sm text-muted-foreground">Date</div>
                          <div className="font-medium">{new Date(order.created_at).toLocaleDateString()}</div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Total</div>
                        <div className="font-bold text-lg text-primary">${order.total.toFixed(2)}</div>
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          order.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : order.status === "processing"
                              ? "bg-blue-100 text-blue-800"
                              : order.status === "shipped"
                                ? "bg-purple-100 text-purple-800"
                                : "bg-green-100 text-green-800"
                        }`}
                      >
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </div>
                      <ChevronDown className={`w-5 h-5 transition ${expandedOrder === order.id ? "rotate-180" : ""}`} />
                    </div>
                  </button>

                  {/* Order Details */}
                  {expandedOrder === order.id && (
                    <div className="border-t border-border p-4 bg-muted/50">
                      <div className="grid md:grid-cols-2 gap-8 mb-6">
                        <div>
                          <h3 className="font-semibold mb-3">Customer Information</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-muted-foreground">Name:</span> {order.customer_name}
                            </div>
                            <div>
                              <span className="text-muted-foreground">Email:</span> {order.customer_email}
                            </div>
                            <div>
                              <span className="text-muted-foreground">Phone:</span> {order.customer_phone}
                            </div>
                            <div>
                              <span className="text-muted-foreground">Address:</span> {order.address}
                            </div>
                            <div>
                              <span className="text-muted-foreground">City:</span> {order.city}
                            </div>
                            <div>
                              <span className="text-muted-foreground">Zip Code:</span> {order.zip_code}
                            </div>
                          </div>
                        </div>
                        <div>
                          <h3 className="font-semibold mb-3">Order Status</h3>
                          <select
                            value={order.status}
                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                            className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-semibold mb-3">Items</h3>
                        <div className="space-y-2">
                          {order.order_items?.map((item) => (
                            <div key={item.id} className="flex justify-between text-sm p-2 bg-background rounded">
                              <span>
                                {item.product_name} x{item.quantity}
                              </span>
                              <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                        <div className="border-t mt-3 pt-3 flex justify-between font-bold">
                          <span>Total</span>
                          <span className="text-primary">${order.total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </main>
  )
}
