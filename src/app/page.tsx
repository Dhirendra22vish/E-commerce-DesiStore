import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { categories, products } from "@/lib/data";
import { ArrowRight, Star } from "lucide-react";

export default function Home() {
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] sm:h-[450px] md:h-[500px] lg:h-[550px] w-full overflow-hidden bg-primary/10">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1589810635657-232948472d98?q=80&w=2000&auto=format&fit=crop"
            alt="Indian Market"
            fill
            className="object-cover opacity-20"
            priority
          />
        </div>
        <div className="container relative flex h-full flex-col items-center justify-center text-center px-4 sm:px-6 md:px-8">
          <h1 className="text-3xl font-bold tracking-tight leading-tight sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-primary max-w-4xl">
            Celebrate Tradition with Modern Style
          </h1>
          <p className="mx-auto mt-4 sm:mt-5 md:mt-6 max-w-[90%] sm:max-w-[600px] md:max-w-[700px] text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed">
            Discover the finest collection of ethnic wear, handcrafted decor, and premium electronics.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0">
            <Button size="lg" asChild className="w-full sm:w-auto">
              <Link href="/products">
                Shop Now <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Marquee Announcement Banner */}
      <section className="bg-primary text-primary-foreground py-3 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap">
          <span className="inline-block px-4 text-sm sm:text-base font-medium">
            🎉 Welcome to DesiStore!
          </span>
          <span className="inline-block px-4 text-sm sm:text-base font-medium">
            ✨ Free Shipping on Orders Above ₹500
          </span>
          <span className="inline-block px-4 text-sm sm:text-base font-medium">
            🎁 Special Discounts on Ethnic Wear
          </span>
          <span className="inline-block px-4 text-sm sm:text-base font-medium">
            🚀 Fast Delivery Across India
          </span>
          <span className="inline-block px-4 text-sm sm:text-base font-medium">
            💯 100% Authentic Products
          </span>
          <span className="inline-block px-4 text-sm sm:text-base font-medium">
            🎉 Welcome to DesiStore!
          </span>
          <span className="inline-block px-4 text-sm sm:text-base font-medium">
            ✨ Free Shipping on Orders Above ₹500
          </span>
          <span className="inline-block px-4 text-sm sm:text-base font-medium">
            🎁 Special Discounts on Ethnic Wear
          </span>
          <span className="inline-block px-4 text-sm sm:text-base font-medium">
            🚀 Fast Delivery Across India
          </span>
          <span className="inline-block px-4 text-sm sm:text-base font-medium">
            💯 100% Authentic Products
          </span>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20">
        <div className="container px-4 sm:px-6 md:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-center mb-6 sm:mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${category.id}`}
                className="group relative overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="aspect-square relative overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-lg font-semibold tracking-tight">{category.name}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-1 mt-1">{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-muted/30">
        <div className="container px-4 sm:px-6 md:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-3">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Featured Products</h2>
            <Link href="/products" className="text-sm sm:text-base text-primary hover:underline flex items-center">
              View All <ArrowRight className="ml-1 h-3 w-3 sm:h-4 sm:w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden">
                <div className="aspect-square relative bg-muted">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <CardHeader className="p-3 sm:p-4">
                  <CardTitle className="text-sm sm:text-base lg:text-lg line-clamp-2">{product.name}</CardTitle>
                  <div className="flex items-center gap-1 text-yellow-500 text-xs sm:text-sm">
                    <Star className="h-3 w-3 sm:h-4 sm:w-4 fill-current" />
                    <span>{product.rating}</span>
                  </div>
                </CardHeader>
                <CardContent className="p-3 sm:p-4 pt-0">
                  <p className="text-base sm:text-lg lg:text-xl font-bold">₹{product.price.toLocaleString("en-IN")}</p>
                </CardContent>
                <CardFooter className="p-3 sm:p-4 pt-0">
                  <Button className="w-full text-xs sm:text-sm">Add to Cart</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
