import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "terminal";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
  download?: boolean | string;
  target?: string;
  rel?: string;
  className?: string;
  icon?: React.ReactNode;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  external,
  download,
  target,
  rel,
  className,
  icon,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-mono uppercase font-medium transition-all duration-150 disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none text-center";

  const variantStyles = {
    primary:
      "bg-[#00ff66] text-[#050807] border border-[#00ff66] hover:bg-[#10b981] hover:border-[#10b981] hover:shadow-[0_0_12px_rgba(0,255,102,0.3)] active:translate-y-0.5",
    secondary:
      "bg-[#13221b] text-[#34d399] border border-[#1d3c2e] hover:bg-[#1a3227] hover:border-[#34d399] hover:text-[#00ff66] active:translate-y-0.5",
    outline:
      "bg-transparent text-[#e5e7eb] border border-[#374151] hover:border-[#00ff66] hover:text-[#00ff66] active:translate-y-0.5",
    ghost:
      "bg-transparent text-[#9ca3af] hover:text-[#00ff66] hover:bg-[#13221b]/50",
    terminal:
      "bg-[#080d0a] text-[#00ff66] border border-[#1d3c2e] hover:border-[#00ff66] hover:shadow-[0_0_8px_rgba(0,255,102,0.2)]",
  };

  const sizeStyles = {
    sm: "text-xs px-3 py-1.5",
    md: "text-xs sm:text-sm px-4 py-2",
    lg: "text-sm sm:text-base px-6 py-3",
  };

  const combinedClassName = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (href) {
    if (external || download) {
      return (
        <a
          href={href}
          download={download}
          target={target || (external ? "_blank" : undefined)}
          rel={rel || (external ? "noopener noreferrer" : undefined)}
          className={combinedClassName}
        >
          {icon && <span className="shrink-0">{icon}</span>}
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClassName}>
        {icon && <span className="shrink-0">{icon}</span>}
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
}
