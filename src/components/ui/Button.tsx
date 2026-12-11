import React from "react";
import Link from "next/link";

interface ButtonProps {
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "ghost" | "outline";
    className?: string;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    href?: string;
}

const Button = ({
    children,
    variant = "primary",
    className = "",
    onClick,
    type = "button",
    href,
}: ButtonProps) => {
    const baseStyles =
        "inline-flex items-center justify-center min-h-[44px] font-medium cursor-pointer select-none transition-all duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-full px-6 py-2.5 text-sm";

    const variants = {
        primary: "bg-orange-500 hover:bg-orange-600 text-white shadow-sm",
        secondary: "bg-white text-gray-900 border border-gray-200 hover:bg-gray-50",
        ghost: "bg-transparent text-gray-600 hover:bg-gray-100",
        outline: "bg-transparent border border-current hover:bg-white/10",
    };

    if (href) {
        const isAnchor = href.startsWith("#");
        const isExternal = href.startsWith("http");
        if (isAnchor || isExternal) {
            return (
                <a
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className={`${baseStyles} ${variants[variant]} ${className}`}
                    onClick={onClick}
                >
                    {children}
                </a>
            );
        }
        return (
            <Link
                href={href}
                onClick={onClick}
                className={`${baseStyles} ${variants[variant]} ${className}`}
            >
                {children}
            </Link>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]} ${className}`}
        >
            {children}
        </button>
    );
};

export default Button;
