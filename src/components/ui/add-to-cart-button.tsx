"use client"

import { Button } from "@/components/ui/button"
import { useCart } from "@/context/CartContext"
import { useToast } from "@/components/ui/toast"

export function AddToCartButton({ product }: { product: any }) {
    const { addToCart } = useCart()
    const { showToast } = useToast()

    const handleAddToCart = () => {
        addToCart(product)
        showToast(product.name)
    }

    return (
        <Button size="lg" className="flex-1" onClick={handleAddToCart}>
            Add to Cart
        </Button>
    )
}
