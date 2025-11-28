"use client"

import { useCart } from "@/context/CartContext"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

interface BuyNowButtonProps {
    product: {
        id: string
        name: string
        price: number
        image: string
    }
}

export function BuyNowButton({ product }: BuyNowButtonProps) {
    const { addToCart } = useCart()
    const router = useRouter()

    const handleBuyNow = () => {
        // Add product to cart
        addToCart(product)
        // Redirect to checkout page
        router.push("/checkout")
    }

    return (
        <Button
            size="lg"
            variant="outline"
            className="flex-1"
            onClick={handleBuyNow}
        >
            Buy Now
        </Button>
    )
}
