import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  glow?: "teal" | "purple" | "orange" | null;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, hover = false, glow = null, children, ...props }, ref) => {
    const baseStyles = "bg-space-800/80 backdrop-blur-md border border-space-600/50 rounded-2xl p-6 transition-all duration-300";
    
    const hoverStyles = hover
      ? "hover:-translate-y-1 hover:shadow-xl hover:shadow-cosmic-teal/10 hover:border-cosmic-teal/30 cursor-pointer"
      : "";
    
    const glowStyles = {
      teal: "shadow-lg shadow-cosmic-teal/20 border-cosmic-teal/50",
      purple: "shadow-lg shadow-cosmic-purple/20 border-cosmic-purple/50",
      orange: "shadow-lg shadow-cosmic-orange/20 border-cosmic-orange/50",
    };

    return (
      <div
        ref={ref}
        className={cn(baseStyles, hoverStyles, glow ? glowStyles[glow] : "", className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-col space-y-1.5 pb-4", className)}
      {...props}
    />
  )
);

CardHeader.displayName = "CardHeader";

const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("text-xl font-semibold text-white font-outfit", className)}
      {...props}
    />
  )
);

CardTitle.displayName = "CardTitle";

const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn("text-sm text-space-400", className)}
      {...props}
    />
  )
);

CardDescription.displayName = "CardDescription";

const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("", className)} {...props} />
  )
);

CardContent.displayName = "CardContent";

const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center pt-4", className)}
      {...props}
    />
  )
);

CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
