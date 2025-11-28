"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/CartContext"

export default function CartPage() {
    const { items, removeFromCart, updateQuantity, total } = useCart()

    if (items.length === 0) {
        return (
            <div className="container flex flex-col items-center justify-center min-h-[60vh] px-4 md:px-6">
                <h1 className="text-2xl font-bold mb-4">Your Cart is Empty</h1>
                <p className="text-muted-foreground mb-8">Looks like you haven't added anything to your cart yet.</p>
                <Button asChild>
                    <Link href="/products">Start Shopping</Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="container px-3 sm:px-4 md:px-6 py-6 sm:py-8">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6 sm:mb-8">Shopping Cart</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
                <div className="lg:col-span-2 space-y-3 sm:space-y-4">
                    {items.map((item) => (
                        <div key={item.id} className="flex gap-3 sm:gap-4 p-3 sm:p-4 border rounded-lg bg-card">
                            <div className="relative h-20 w-20 sm:h-24 sm:w-24 flex-shrink-0 overflow-hidden rounded-md border bg-muted">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="flex flex-1 flex-col justify-between min-w-0">
                                <div className="flex justify-between gap-2">
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-sm sm:text-base line-clamp-2">{item.name}</h3>
                                        <p className="text-xs sm:text-sm text-muted-foreground">₹{item.price.toLocaleString("en-IN")}</p>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-destructive hover:text-destructive/90 h-8 w-8 sm:h-9 sm:w-9 flex-shrink-0"
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        <Trash2 className="h-4 w-4 sm:h-5 sm:w-5" />
                                        <span className="sr-only">Remove</span>
                                    </Button>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="h-7 w-7 sm:h-8 sm:w-8"
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        disabled={item.quantity <= 1}
                                    >
                                        <Minus className="h-3 w-3" />
                                    </Button>
                                    <span className="w-6 sm:w-8 text-center text-xs sm:text-sm font-medium">{item.quantity}</span>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="h-7 w-7 sm:h-8 sm:w-8"
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    >
                                        <Plus className="h-3 w-3" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="lg:col-span-1">
                    <div className="p-4 sm:p-6 border rounded-lg bg-muted/30 sticky top-20">
                        <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Order Summary</h2>
                        <div className="space-y-2 mb-3 sm:mb-4">
                            <div className="flex justify-between text-xs sm:text-sm">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span className="font-medium">₹{total.toLocaleString("en-IN")}</span>
                            </div>
                            <div className="flex justify-between text-xs sm:text-sm">
                                <span className="text-muted-foreground">Shipping</span>
                                <span className="text-green-600 font-medium">Free</span>
                            </div>
                            <div className="border-t pt-2 mt-2 flex justify-between font-bold text-sm sm:text-base">
                                <span>Total</span>
                                <span>₹{total.toLocaleString("en-IN")}</span>
                            </div>
                        </div>
                        <Button className="w-full text-sm sm:text-base" size="lg" asChild>
                            <Link href="/checkout">
                                Proceed to Checkout <ArrowRight className="ml-2 h-3 w-3 sm:h-4 sm:w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
