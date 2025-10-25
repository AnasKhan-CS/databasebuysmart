"use client"

import type { Product } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import { Minus, Plus } from "lucide-react"

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
  onUpdateQuantity: (productId: string, quantity: number) => void
  cartQuantity: number
}

export function ProductCard({ product, onAddToCart, onUpdateQuantity, cartQuantity }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48 bg-muted">
        <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
      </div>
      <div className="p-4">
        <div className="text-sm text-muted-foreground mb-1">{product.category}</div>
        <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
        <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</span>

          {cartQuantity > 0 ? (
            <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
              <button
                onClick={() => onUpdateQuantity(product.id, cartQuantity - 1)}
                className="p-1 hover:bg-background rounded transition"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-semibold">{cartQuantity}</span>
              <button
                onClick={() => onUpdateQuantity(product.id, cartQuantity + 1)}
                className="p-1 hover:bg-background rounded transition"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Button
              onClick={() => onAddToCart(product)}
              disabled={product.stock === 0}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
