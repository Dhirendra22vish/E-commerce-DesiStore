"use client"

import { createContext, useContext, useState, ReactNode } from "react"
import { CheckCircle, X } from "lucide-react"

interface Toast {
    id: number
    message: string
    productName: string
}

interface ToastContextType {
    showToast: (productName: string) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

let toastId = 0

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([])

    const showToast = (productName: string) => {
        const id = toastId++
        const newToast: Toast = {
            id,
            message: "Added to cart",
            productName,
        }

        setToasts((prev) => [...prev, newToast])

        // Auto remove after 3 seconds
        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id))
        }, 3000)
    }

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            {/* Toast Container */}
            <div className="fixed top-20 right-4 z-50 flex flex-col gap-2 pointer-events-none">
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className="pointer-events-auto animate-slide-in-right bg-white dark:bg-gray-800 border-2 border-green-500 shadow-lg rounded-lg p-4 min-w-[300px] max-w-[400px]"
                    >
                        <div className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                                <p className="font-semibold text-sm text-gray-900 dark:text-white">{toast.message}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 line-clamp-1">
                                    {toast.productName}
                                </p>
                            </div>
                            <button
                                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    )
}

export function useToast() {
    const context = useContext(ToastContext)
    if (!context) {
        throw new Error("useToast must be used within ToastProvider")
    }
    return context
}
