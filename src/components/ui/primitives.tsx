import * as React from "react"
import { cn } from "@/lib/utils"

// Card
export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={cn("rounded-xl border border-gray-100 bg-white shadow-sm", className)} {...props} />
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
    return <h3 className={cn("font-semibold leading-none tracking-tight", className)} {...props} />
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={cn("p-6 pt-0", className)} {...props} />
}

// Badge
export function Badge({ className, variant = "default", ...props }: React.HTMLAttributes<HTMLDivElement> & { variant?: "default" | "success" | "warning" | "destructive" | "outline" }) {
    const variants = {
        default: "bg-gray-100 text-gray-800",
        success: "bg-green-50 text-green-700 ring-1 ring-inset ring-green-600/20",
        warning: "bg-yellow-50 text-yellow-800 ring-1 ring-inset ring-yellow-600/20",
        destructive: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/10",
        outline: "text-gray-950 ring-1 ring-inset ring-gray-200",
    }
    return (
        <div className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset", variants[variant], className)} {...props} />
    )
}

// Button
export function Button({ className, variant = "primary", size = "default", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "outline" | "ghost", size?: "default" | "sm" | "icon" }) {
    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
        secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
        outline: "border border-gray-300 bg-transparent hover:bg-gray-50 text-gray-700",
        ghost: "hover:bg-gray-100 hover:text-gray-900 text-gray-600",
    }
    const sizes = {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        icon: "h-9 w-9",
    }
    return (
        <button className={cn("inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:pointer-events-none disabled:opacity-50", variants[variant], sizes[size], className)} {...props} />
    )
}

// Tabs (Context-based)
const TabsContext = React.createContext<{
    value: string;
    setValue: (value: string) => void;
    onValueChange?: (value: string) => void;
} | null>(null);

export function Tabs({ defaultValue, children, onValueChange }: { defaultValue: string, children: React.ReactNode, onValueChange?: (val: string) => void }) {
    const [value, setValue] = React.useState(defaultValue);

    return (
        <TabsContext.Provider value={{ value, setValue, onValueChange }}>
            <div className="w-full">
                {children}
            </div>
        </TabsContext.Provider>
    );
}

export function TabsList({ className, children }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={cn("inline-flex h-10 items-center justify-center rounded-md text-gray-500", className)}>
            {children}
        </div>
    )
}

export function TabsTrigger({ value, children, className }: { value: string, children: React.ReactNode, className?: string }) {
    const context = React.useContext(TabsContext);
    if (!context) throw new Error("TabsTrigger must be used within Tabs");

    const isSelected = context.value === value;

    return (
        <button
            onClick={() => {
                context.setValue(value);
                context.onValueChange?.(value);
            }}
            className={cn(
                "inline-flex items-center justify-center whitespace-nowrap px-4 py-2 text-sm font-medium transition-all border-b-2",
                isSelected ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300",
                className
            )}
        >
            {children}
        </button>
    )
}

export function TabsContent({ value, children }: { value: string, children: React.ReactNode }) {
    const context = React.useContext(TabsContext);
    if (!context) throw new Error("TabsContent must be used within Tabs");

    if (context.value !== value) return null;

    return (
        <div className="mt-4 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2">
            {children}
        </div>
    )
}
