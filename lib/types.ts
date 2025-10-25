export interface Product {
  id: string
  name: string
  category: string
  price: number
  image: string
  description: string
  stock: number
}

export interface CartItem {
  productId: string
  quantity: number
  price: number
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  customerName: string
  customerEmail: string
  customerPhone: string
  address: string
  city: string
  zipCode: string
  status: "pending" | "processing" | "shipped" | "delivered"
  createdAt: string
}
