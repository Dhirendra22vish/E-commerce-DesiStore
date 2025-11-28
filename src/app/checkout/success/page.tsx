import Link from "next/link"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CheckoutSuccessPage() {
    return (
        <div className="container flex flex-col items-center justify-center min-h-[60vh] px-4 md:px-6 text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mb-6" />
            <h1 className="text-3xl font-bold tracking-tight mb-4">Order Placed Successfully!</h1>
            <p className="text-muted-foreground max-w-[600px] mb-8">
                Thank you for your purchase. Your order has been confirmed and will be shipped shortly. You will receive an email confirmation with tracking details.
            </p>
            <Button asChild size="lg">
                <Link href="/">Continue Shopping</Link>
            </Button>
        </div>
    )
}
