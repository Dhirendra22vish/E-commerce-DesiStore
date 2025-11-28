"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { ShoppingBag, User, Search, Menu, X, LogOut, UserCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "@/context/CartContext"
import { useAuth } from "@/context/AuthContext"
import { products } from "@/lib/data"
import { useRouter } from "next/navigation"

export function Header() {
    const { items } = useCart()
    const { user, isAuthenticated, signOut } = useAuth()
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [userMenuOpen, setUserMenuOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState("")
    const [searchFocused, setSearchFocused] = useState(false)
    const [suggestions, setSuggestions] = useState<typeof products>([])
    const searchRef = useRef<HTMLDivElement>(null)
    const router = useRouter()

    // Handle search suggestions
    useEffect(() => {
        if (searchQuery.trim().length > 0) {
            const filtered = products.filter(product =>
                product.name.toLowerCase().startsWith(searchQuery.toLowerCase()) ||
                product.category.toLowerCase().startsWith(searchQuery.toLowerCase())
            ).slice(0, 5) // Limit to 5 suggestions
            setSuggestions(filtered)
        } else {
            setSuggestions([])
        }
    }, [searchQuery])

    // Close suggestions when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setSearchFocused(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    const handleSuggestionClick = (productId: string) => {
        setSearchQuery("")
        setSearchFocused(false)
        setSuggestions([])
        router.push(`/products/${productId}`)
    }

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            router.push(`/products?search=${encodeURIComponent(searchQuery)}`)
            setSearchQuery("")
            setSearchFocused(false)
        }
    }

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 sm:h-16 items-center justify-between px-3 sm:px-4 md:px-6">
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden h-9 w-9"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        <span className="sr-only">Toggle menu</span>
                    </Button>
                    <Link href="/" className="flex items-center gap-1.5 sm:gap-2">
                        <ShoppingBag className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                        <span className="text-lg sm:text-xl font-bold tracking-tight text-primary">DesiStore</span>
                    </Link>
                </div>

                <nav className="hidden md:flex items-center gap-4 lg:gap-6 text-sm font-medium">
                    <Link href="/" className="transition-colors hover:text-primary">
                        Home
                    </Link>
                    <Link href="/products" className="transition-colors hover:text-primary">
                        Products
                    </Link>
                    <Link href="/about" className="transition-colors hover:text-primary">
                        About
                    </Link>
                    <Link href="/contact" className="transition-colors hover:text-primary">
                        Contact
                    </Link>
                </nav>

                <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
                    {/* Search with Suggestions */}
                    <div ref={searchRef} className="relative hidden lg:block w-full max-w-sm">
                        <form onSubmit={handleSearchSubmit}>
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
                            <Input
                                type="search"
                                placeholder="Search products..."
                                className="w-[200px] xl:w-[300px] pl-8"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onFocus={() => setSearchFocused(true)}
                            />
                        </form>

                        {/* Suggestions Dropdown */}
                        {searchFocused && suggestions.length > 0 && (
                            <div className="absolute top-full mt-1 w-full bg-background border rounded-lg shadow-lg max-h-80 overflow-y-auto z-50">
                                {suggestions.map((product) => (
                                    <button
                                        key={product.id}
                                        onClick={() => handleSuggestionClick(product.id)}
                                        className="w-full px-4 py-3 text-left hover:bg-muted flex items-center gap-3 border-b last:border-b-0"
                                    >
                                        <Search className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium truncate">{product.name}</p>
                                            <p className="text-xs text-muted-foreground truncate">{product.category}</p>
                                        </div>
                                        <span className="text-sm font-semibold text-primary">₹{product.price.toLocaleString("en-IN")}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* User Menu */}
                    {isAuthenticated ? (
                        <div className="relative">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="hidden sm:flex h-9 w-9"
                                onClick={() => setUserMenuOpen(!userMenuOpen)}
                            >
                                <UserCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                                <span className="sr-only">User menu</span>
                            </Button>

                            {userMenuOpen && (
                                <div className="absolute right-0 mt-2 w-56 bg-background border rounded-lg shadow-lg py-2 z-50">
                                    <div className="px-4 py-2 border-b">
                                        <p className="text-sm font-medium">{user?.name}</p>
                                        <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                                    </div>
                                    <button
                                        onClick={() => {
                                            signOut()
                                            setUserMenuOpen(false)
                                        }}
                                        className="w-full px-4 py-2 text-left text-sm hover:bg-muted flex items-center gap-2"
                                    >
                                        <LogOut className="h-4 w-4" />
                                        Sign Out
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link href="/signin">
                            <Button variant="ghost" size="icon" className="hidden sm:flex h-9 w-9">
                                <User className="h-4 w-4 sm:h-5 sm:w-5" />
                                <span className="sr-only">Sign In</span>
                            </Button>
                        </Link>
                    )}

                    <Link href="/cart">
                        <Button variant="ghost" size="icon" className="relative h-9 w-9">
                            <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5" />
                            <span className="sr-only">Cart</span>
                            {itemCount > 0 && (
                                <span className="absolute -top-1 -right-1 h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-primary text-[9px] sm:text-[10px] font-bold text-primary-foreground flex items-center justify-center">
                                    {itemCount > 99 ? '99+' : itemCount}
                                </span>
                            )}
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t bg-background">
                    <nav className="container px-4 py-4 flex flex-col gap-4">
                        <Link
                            href="/"
                            className="text-sm font-medium transition-colors hover:text-primary py-2"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            href="/products"
                            className="text-sm font-medium transition-colors hover:text-primary py-2"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Products
                        </Link>
                        <Link
                            href="/about"
                            className="text-sm font-medium transition-colors hover:text-primary py-2"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            About
                        </Link>
                        <Link
                            href="/contact"
                            className="text-sm font-medium transition-colors hover:text-primary py-2"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Contact
                        </Link>

                        {/* Mobile Auth */}
                        {isAuthenticated ? (
                            <div className="border-t pt-4 space-y-2">
                                <div className="px-2 py-2">
                                    <p className="text-sm font-medium">{user?.name}</p>
                                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                                </div>
                                <button
                                    onClick={() => {
                                        signOut()
                                        setMobileMenuOpen(false)
                                    }}
                                    className="w-full text-left px-2 py-2 text-sm font-medium text-red-600 hover:text-red-700 flex items-center gap-2"
                                >
                                    <LogOut className="h-4 w-4" />
                                    Sign Out
                                </button>
                            </div>
                        ) : (
                            <div className="border-t pt-4">
                                <Link
                                    href="/signin"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <Button className="w-full">Sign In</Button>
                                </Link>
                            </div>
                        )}

                        <div className="relative pt-2">
                            <Search className="absolute left-2.5 top-4.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search products..."
                                className="pl-8"
                            />
                        </div>
                    </nav>
                </div>
            )}
        </header>
    )
}
