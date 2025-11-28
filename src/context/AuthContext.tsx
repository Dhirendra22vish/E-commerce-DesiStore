"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

interface User {
    id: string
    name: string
    email: string
}

interface AuthContextType {
    user: User | null
    isAuthenticated: boolean
    signIn: (email: string, password: string) => Promise<boolean>
    signUp: (name: string, email: string, password: string) => Promise<boolean>
    signOut: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isAuthenticated, setIsAuthenticated] = useState(false)

    // Load user from localStorage on mount
    useEffect(() => {
        const savedUser = localStorage.getItem("user")
        if (savedUser) {
            const parsedUser = JSON.parse(savedUser)
            setUser(parsedUser)
            setIsAuthenticated(true)
        }
    }, [])

    const signIn = async (email: string, password: string): Promise<boolean> => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Get users from localStorage
        const usersData = localStorage.getItem("users")
        const users = usersData ? JSON.parse(usersData) : []

        // Find user with matching credentials
        const foundUser = users.find(
            (u: any) => u.email === email && u.password === password
        )

        if (foundUser) {
            const userData = {
                id: foundUser.id,
                name: foundUser.name,
                email: foundUser.email,
            }
            setUser(userData)
            setIsAuthenticated(true)
            localStorage.setItem("user", JSON.stringify(userData))
            return true
        }

        return false
    }

    const signUp = async (name: string, email: string, password: string): Promise<boolean> => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Get existing users
        const usersData = localStorage.getItem("users")
        const users = usersData ? JSON.parse(usersData) : []

        // Check if email already exists
        if (users.some((u: any) => u.email === email)) {
            return false
        }

        // Create new user
        const newUser = {
            id: Date.now().toString(),
            name,
            email,
            password, // In production, this should be hashed
        }

        users.push(newUser)
        localStorage.setItem("users", JSON.stringify(users))

        // Auto sign in after sign up
        const userData = {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
        }
        setUser(userData)
        setIsAuthenticated(true)
        localStorage.setItem("user", JSON.stringify(userData))

        return true
    }

    const signOut = () => {
        setUser(null)
        setIsAuthenticated(false)
        localStorage.removeItem("user")
    }

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, signIn, signUp, signOut }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}
