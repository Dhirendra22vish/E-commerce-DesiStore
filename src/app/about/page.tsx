import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingBag, Heart, Users, Award } from "lucide-react"

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[300px] sm:h-[350px] md:h-[400px] w-full overflow-hidden bg-primary/10">
                <div className="absolute inset-0">
                    <Image
                        src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=2000&auto=format&fit=crop&q=80"
                        alt="About DesiStore"
                        fill
                        className="object-cover opacity-20"
                        priority
                    />
                </div>
                <div className="container relative flex h-full flex-col items-center justify-center text-center px-4 sm:px-6 md:px-8">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary mb-3 sm:mb-4">
                        About DesiStore
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl">
                        Your trusted destination for authentic Indian products and modern essentials
                    </p>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="py-12 sm:py-16 md:py-20">
                <div className="container px-4 sm:px-6 md:px-8">
                    <div className="max-w-3xl mx-auto text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4 sm:mb-6">Our Story</h2>
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
                            Founded with a passion for celebrating Indian culture and craftsmanship, DesiStore brings together the finest collection of traditional and modern products under one roof. We believe in preserving our rich heritage while embracing contemporary lifestyle needs.
                        </p>
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                            From handcrafted ethnic wear to cutting-edge electronics, from artisanal home decor to premium beauty products, we curate every item with care to ensure quality, authenticity, and value for our customers.
                        </p>
                    </div>

                    {/* Values Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
                        <Card className="text-center">
                            <CardContent className="pt-6 pb-6">
                                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary/10 mb-4">
                                    <ShoppingBag className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                                </div>
                                <h3 className="text-base sm:text-lg font-semibold mb-2">Quality Products</h3>
                                <p className="text-xs sm:text-sm text-muted-foreground">
                                    Carefully curated items that meet our high standards
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="text-center">
                            <CardContent className="pt-6 pb-6">
                                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary/10 mb-4">
                                    <Heart className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                                </div>
                                <h3 className="text-base sm:text-lg font-semibold mb-2">Customer First</h3>
                                <p className="text-xs sm:text-sm text-muted-foreground">
                                    Your satisfaction is our top priority
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="text-center">
                            <CardContent className="pt-6 pb-6">
                                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary/10 mb-4">
                                    <Users className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                                </div>
                                <h3 className="text-base sm:text-lg font-semibold mb-2">Community</h3>
                                <p className="text-xs sm:text-sm text-muted-foreground">
                                    Supporting local artisans and craftsmen
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="text-center">
                            <CardContent className="pt-6 pb-6">
                                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary/10 mb-4">
                                    <Award className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                                </div>
                                <h3 className="text-base sm:text-lg font-semibold mb-2">Authenticity</h3>
                                <p className="text-xs sm:text-sm text-muted-foreground">
                                    Genuine products with verified quality
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-muted/30">
                <div className="container px-4 sm:px-6 md:px-8">
                    <div className="max-w-4xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">Our Mission</h2>
                                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                    To make authentic Indian products and quality lifestyle essentials accessible to everyone, while supporting local artisans and promoting sustainable practices. We strive to be the bridge between tradition and modernity.
                                </p>
                            </div>
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">Our Vision</h2>
                                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                    To become India's most trusted e-commerce platform, known for our commitment to quality, authenticity, and customer satisfaction. We envision a future where every household can experience the best of Indian craftsmanship.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 sm:py-16 md:py-20">
                <div className="container px-4 sm:px-6 md:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
                        <div>
                            <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-2">60+</div>
                            <div className="text-xs sm:text-sm text-muted-foreground">Products</div>
                        </div>
                        <div>
                            <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-2">8</div>
                            <div className="text-xs sm:text-sm text-muted-foreground">Categories</div>
                        </div>
                        <div>
                            <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-2">1000+</div>
                            <div className="text-xs sm:text-sm text-muted-foreground">Happy Customers</div>
                        </div>
                        <div>
                            <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-2">24/7</div>
                            <div className="text-xs sm:text-sm text-muted-foreground">Support</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
