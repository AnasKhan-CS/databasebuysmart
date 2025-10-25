"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { ProductCard } from "@/components/product-card"
import { getProducts, getCart, saveCart, initializeProducts } from "@/lib/storage"
import type { Product, CartItem } from "@/lib/types"
import { Search } from "lucide-react"

export default function ProductsPage() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartCount, setCartCount] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [searchQuery, setSearchQuery] = useState<string>("")

  useEffect(() => {
    initializeProducts()
    const allProducts = getProducts()
    setProducts(allProducts)
    const currentCart = getCart()
    setCart(currentCart)
    setCartCount(currentCart.reduce((sum, item) => sum + item.quantity, 0))
  }, [])

  const categories = ["All", ...new Set(products.map((p) => p.category))]

  let filteredProducts = selectedCategory === "All" ? products : products.filter((p) => p.category === selectedCategory)

  if (searchQuery.trim()) {
    filteredProducts = filteredProducts.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  }

  const handleAddToCart = (product: Product) => {
    const currentCart = getCart()
    const existingItem = currentCart.find((item) => item.productId === product.id)

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      currentCart.push({
        productId: product.id,
        quantity: 1,
        price: product.price,
      })
    }

    saveCart(currentCart)
    setCart(currentCart)
    setCartCount(currentCart.reduce((sum, item) => sum + item.quantity, 0))
  }

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    const currentCart = getCart()
    const cartItem = currentCart.find((item) => item.productId === productId)

    if (cartItem) {
      if (quantity <= 0) {
        const index = currentCart.indexOf(cartItem)
        currentCart.splice(index, 1)
      } else {
        cartItem.quantity = quantity
      }
    }

    saveCart(currentCart)
    setCart(currentCart)
    setCartCount(currentCart.reduce((sum, item) => sum + item.quantity, 0))
  }

  return (
    <>
      <Header cartCount={cartCount} />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-8">Our Products</h1>

          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition whitespace-nowrap ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onUpdateQuantity={handleUpdateQuantity}
                  cartQuantity={cart.find((item) => item.productId === product.id)?.quantity || 0}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">No products found matching your search.</p>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
