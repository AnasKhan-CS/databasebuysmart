import type { Product, Order, CartItem } from "./types"

const PRODUCTS_KEY = "grocery_products"
const ORDERS_KEY = "grocery_orders"
const CART_KEY = "grocery_cart"
const ORDER_COUNTER_KEY = "grocery_order_counter"

const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Fresh Apples",
    category: "Fruits",
    price: 4.99,
    image: "/fresh-red-apples.png",
    description: "Crisp and juicy red apples",
    stock: 50,
  },
  {
    id: "2",
    name: "Organic Bananas",
    category: "Fruits",
    price: 2.99,
    image: "/yellow-bananas-bunch.png",
    description: "Ripe organic bananas",
    stock: 40,
  },
  {
    id: "3",
    name: "Carrots",
    category: "Vegetables",
    price: 1.99,
    image: "/fresh-orange-carrots.jpg",
    description: "Fresh orange carrots",
    stock: 60,
  },
  {
    id: "4",
    name: "Broccoli",
    category: "Vegetables",
    price: 3.49,
    image: "/fresh-green-broccoli.jpg",
    description: "Fresh green broccoli",
    stock: 35,
  },
  {
    id: "5",
    name: "Tomatoes",
    category: "Vegetables",
    price: 3.99,
    image: "/ripe-red-tomatoes.jpg",
    description: "Ripe red tomatoes",
    stock: 45,
  },
  {
    id: "6",
    name: "Milk",
    category: "Dairy",
    price: 3.49,
    image: "/vintage-milk-bottle.png",
    description: "Fresh whole milk",
    stock: 30,
  },
  {
    id: "7",
    name: "Cheese",
    category: "Dairy",
    price: 5.99,
    image: "/cheddar-cheese-block.png",
    description: "Cheddar cheese block",
    stock: 25,
  },
  {
    id: "8",
    name: "Bread",
    category: "Bakery",
    price: 2.49,
    image: "/fresh-whole-wheat-bread.jpg",
    description: "Fresh whole wheat bread",
    stock: 20,
  },
]

export function initializeProducts() {
  if (typeof window === "undefined") return
  const existing = localStorage.getItem(PRODUCTS_KEY)
  if (!existing) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(MOCK_PRODUCTS))
  }
}

export function getProducts(): Product[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(PRODUCTS_KEY)
  return data ? JSON.parse(data) : MOCK_PRODUCTS
}

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(CART_KEY)
  return data ? JSON.parse(data) : []
}

export function saveCart(cart: CartItem[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(CART_KEY, JSON.stringify(cart))
}

export function clearCart() {
  if (typeof window === "undefined") return
  localStorage.removeItem(CART_KEY)
}

export function getOrders(): Order[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(ORDERS_KEY)
  return data ? JSON.parse(data) : []
}

export function generateOrderNumber(): string {
  if (typeof window === "undefined") return "GRO-00001"
  let counter = Number.parseInt(localStorage.getItem(ORDER_COUNTER_KEY) || "0", 10)
  counter += 1
  localStorage.setItem(ORDER_COUNTER_KEY, counter.toString())
  return `GRO-${String(counter).padStart(5, "0")}`
}

export function saveOrder(order: Order) {
  if (typeof window === "undefined") return
  const orders = getOrders()
  orders.push(order)
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
}

export function updateOrderStatus(orderId: string, status: Order["status"]) {
  if (typeof window === "undefined") return
  const orders = getOrders()
  const order = orders.find((o) => o.id === orderId)
  if (order) {
    order.status = status
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
  }
}
