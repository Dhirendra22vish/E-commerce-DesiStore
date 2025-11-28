import Link from "next/link"
import { Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
    return (
        <footer className="border-t bg-muted/40">
            <div className="container px-4 md:px-6 py-8 md:py-12">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
                    <div className="space-y-3">
                        <h3 className="text-lg font-semibold text-primary">DesiStore</h3>
                        <p className="text-sm text-muted-foreground">
                            Your trusted destination for authentic Indian products.
                        </p>
                        <p className="text-sm text-muted-foreground mt-2">
                            123 Mall Road, Civil Lines<br />
                            Kanpur, Uttar Pradesh 208001
                        </p>
                    </div>
                    <div className="space-y-3">
                        <h3 className="text-sm font-medium">Shop</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/products?category=clothing" className="hover:text-primary">Clothing</Link></li>
                            <li><Link href="/products?category=electronics" className="hover:text-primary">Electronics</Link></li>
                            <li><Link href="/products?category=home" className="hover:text-primary">Home Decor</Link></li>
                            <li><Link href="/products?category=beauty" className="hover:text-primary">Beauty</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-3">
                        <h3 className="text-sm font-medium">Company</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
                            <li><Link href="/terms" className="hover:text-primary">Terms & Conditions</Link></li>
                            <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-3">
                        <h3 className="text-sm font-medium">Connect</h3>
                        <div className="flex space-x-4">
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Facebook className="h-5 w-5" />
                                <span className="sr-only">Facebook</span>
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Instagram className="h-5 w-5" />
                                <span className="sr-only">Instagram</span>
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Twitter className="h-5 w-5" />
                                <span className="sr-only">Twitter</span>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
                    &copy; {new Date().getFullYear()} DesiStore. All rights reserved.
                </div>
            </div>
        </footer>
    )
}
