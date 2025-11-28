import Link from "next/link"
import { ProductCard } from "@/components/ui/product-card"
import { products, categories } from "@/lib/data"
import { Button } from "@/components/ui/button"

export default async function ProductsPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const params = await searchParams
    const categoryFilter = typeof params.category === 'string' ? params.category : undefined

    const filteredProducts = categoryFilter
        ? products.filter((p) => p.category === categoryFilter)
        : products

    return (
        <div className="container px-4 md:px-6 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Filters */}
                <aside className="w-full md:w-64 space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Categories</h3>
                        <div className="flex flex-col space-y-2">
                            <Link href="/products">
                                <Button
                                    variant={!categoryFilter ? "secondary" : "ghost"}
                                    className="w-full justify-start"
                                >
                                    All Products
                                </Button>
                            </Link>
                            {categories.map((category) => (
                                <Link key={category.id} href={`/products?category=${category.id}`}>
                                    <Button
                                        variant={categoryFilter === category.id ? "secondary" : "ghost"}
                                        className="w-full justify-start"
                                    >
                                        {category.name}
                                    </Button>
                                </Link>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold tracking-tight">
                            {categoryFilter
                                ? categories.find((c) => c.id === categoryFilter)?.name
                                : "All Products"}
                        </h1>
                        <p className="text-muted-foreground mt-2">
                            Showing {filteredProducts.length} results
                        </p>
                    </div>

                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-lg text-muted-foreground">No products found in this category.</p>
                            <Button variant="link" asChild className="mt-4">
                                <Link href="/products">View all products</Link>
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
