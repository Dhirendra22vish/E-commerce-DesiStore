"use client"

import Image from "next/image"
import Link from "next/link"
import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useCart } from "@/context/CartContext"

interface Product {
    id: string
    name: string
    description: string
    price: number
    category: string
    image: string
    rating: number
}

interface ProductCardProps {
    product: Product
}

export function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useCart()

    return (
        <Card className="overflow-hidden flex flex-col h-full">
            <div className="aspect-square relative bg-muted">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-top transition-transform hover:scale-105"
                />
            </div>
            <CardHeader className="p-4">
                <Link href={`/products/${product.id}`} className="hover:underline">
                    <CardTitle className="text-lg line-clamp-1">{product.name}</CardTitle>
                </Link>
                <div className="flex items-center gap-1 text-yellow-500 text-sm">
                    <Star className="h-4 w-4 fill-current" />
                    <span>{product.rating}</span>
                </div>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex-1">
                <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{product.description}</p>
                <p className="text-xl font-bold text-primary">₹{product.price.toLocaleString("en-IN")}</p>
            </CardContent>
            <CardFooter className="p-4 pt-0">
                <Button className="w-full" onClick={() => addToCart(product)}>Add to Cart</Button>
            </CardFooter>
        </Card>
    )
}
