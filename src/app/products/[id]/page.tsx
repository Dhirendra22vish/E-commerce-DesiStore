import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Star, Truck, ShieldCheck, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { products } from "@/lib/data"
import { AddToCartButton } from "@/components/ui/add-to-cart-button"
import { BuyNowButton } from "@/components/ui/buy-now-button"

export default async function ProductPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const product = products.find((p) => p.id === id)

    if (!product) {
        notFound()
    }

    return (
        <div className="container px-4 md:px-6 py-8">
            <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Products
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                <div className="relative aspect-square overflow-hidden rounded-lg border bg-muted">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover object-top"
                        priority
                    />
                </div>

                <div className="flex flex-col gap-6">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight mb-2">{product.name}</h1>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex items-center">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`h-5 w-5 ${i < Math.floor(product.rating)
                                            ? "fill-primary text-primary"
                                            : "fill-muted text-muted"
                                            }`}
                                    />
                                ))}
                            </div>
                            <span className="text-sm text-muted-foreground">
                                ({product.rating} rating)
                            </span>
                        </div>
                        <p className="text-3xl font-bold text-primary">
                            ₹{product.price.toLocaleString("en-IN")}
                        </p>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">{product.description}</p>

                    <div className="flex flex-col gap-3 py-4 border-y">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Truck className="h-5 w-5 text-primary" />
                            <span>Free Delivery on orders above ₹500</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <ShieldCheck className="h-5 w-5 text-primary" />
                            <span>1 Year Warranty</span>
                        </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                        <AddToCartButton product={product} />
                        <BuyNowButton product={product} />
                    </div>
                </div>
            </div>
        </div>
    )
}
