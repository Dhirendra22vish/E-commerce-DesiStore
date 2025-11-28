"use client"

import { useState, useEffect } from "react"
import { useCart } from "@/context/CartContext"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"

export default function CheckoutPage() {
    const { items, total, clearCart } = useCart()
    const { isAuthenticated } = useAuth()
    const router = useRouter()
    const [isProcessing, setIsProcessing] = useState(false)
    const [isChecking, setIsChecking] = useState(true)

    // Check authentication on mount
    useEffect(() => {
        if (!isAuthenticated) {
            // Redirect to signup page if not authenticated
            router.push("/signup")
        } else {
            setIsChecking(false)
        }
    }, [isAuthenticated, router])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsProcessing(true)
        // Simulate payment processing
        await new Promise((resolve) => setTimeout(resolve, 2000))
        clearCart()
        router.push("/checkout/success")
    }

    // Show loading while checking authentication
    if (isChecking) {
        return (
            <div className="container py-20 text-center">
                <p className="text-lg">Checking authentication...</p>
            </div>
        )
    }

    if (items.length === 0) {
        return (
            <div className="container py-20 text-center">
                <h1 className="text-2xl font-bold">Your cart is empty</h1>
            </div>
        )
    }

    return (
        <div className="container px-3 sm:px-4 md:px-6 py-6 sm:py-8">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6 sm:mb-8">Checkout</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
                <div className="lg:col-span-2">
                    <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
                        <Card>
                            <CardHeader className="p-4 sm:p-6">
                                <CardTitle className="text-lg sm:text-xl">Shipping Address</CardTitle>
                            </CardHeader>
                            <CardContent className="grid gap-3 sm:gap-4 p-4 sm:p-6 pt-0">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                    <div className="space-y-2">
                                        <label htmlFor="firstName" className="text-xs sm:text-sm font-medium">First Name</label>
                                        <Input id="firstName" required placeholder="John" className="text-sm" />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="lastName" className="text-xs sm:text-sm font-medium">Last Name</label>
                                        <Input id="lastName" required placeholder="Doe" className="text-sm" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="address" className="text-xs sm:text-sm font-medium">Address</label>
                                    <Input id="address" required placeholder="123 Main St" className="text-sm" />
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                    <div className="space-y-2">
                                        <label htmlFor="city" className="text-xs sm:text-sm font-medium">City</label>
                                        <Input id="city" required placeholder="Mumbai" className="text-sm" />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="zip" className="text-xs sm:text-sm font-medium">ZIP Code</label>
                                        <Input id="zip" required placeholder="400001" className="text-sm" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="phone" className="text-xs sm:text-sm font-medium">Phone</label>
                                    <Input id="phone" required type="tel" placeholder="+91 98765 43210" className="text-sm" />
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="p-4 sm:p-6">
                                <CardTitle className="text-lg sm:text-xl">Payment Method</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3 sm:space-y-4 p-4 sm:p-6 pt-0">
                                <div className="flex items-center space-x-2 border p-3 sm:p-4 rounded-md">
                                    <input type="radio" id="upi" name="payment" value="upi" defaultChecked className="h-4 w-4" />
                                    <label htmlFor="upi" className="text-xs sm:text-sm font-medium">UPI (Google Pay, PhonePe, Paytm)</label>
                                </div>
                                <div className="flex items-center space-x-2 border p-3 sm:p-4 rounded-md">
                                    <input type="radio" id="card" name="payment" value="card" className="h-4 w-4" />
                                    <label htmlFor="card" className="text-xs sm:text-sm font-medium">Credit/Debit Card</label>
                                </div>
                                <div className="flex items-center space-x-2 border p-3 sm:p-4 rounded-md">
                                    <input type="radio" id="cod" name="payment" value="cod" className="h-4 w-4" />
                                    <label htmlFor="cod" className="text-xs sm:text-sm font-medium">Cash on Delivery</label>
                                </div>
                            </CardContent>
                        </Card>

                        <Button type="submit" size="lg" className="w-full text-sm sm:text-base" disabled={isProcessing}>
                            {isProcessing ? "Processing..." : `Pay ₹${total.toLocaleString("en-IN")}`}
                        </Button>
                    </form>
                </div>

                <div className="lg:col-span-1">
                    <Card className="sticky top-20">
                        <CardHeader className="p-4 sm:p-6">
                            <CardTitle className="text-lg sm:text-xl">Order Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 sm:space-y-4 p-4 sm:p-6 pt-0">
                            {items.map((item) => (
                                <div key={item.id} className="flex justify-between text-xs sm:text-sm">
                                    <span className="line-clamp-1 flex-1 mr-2">{item.name} x {item.quantity}</span>
                                    <span className="font-medium">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                                </div>
                            ))}
                            <div className="border-t pt-3 sm:pt-4 flex justify-between font-bold text-sm sm:text-base">
                                <span>Total</span>
                                <span>₹{total.toLocaleString("en-IN")}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
