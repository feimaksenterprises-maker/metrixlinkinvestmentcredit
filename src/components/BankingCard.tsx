import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface BankingCardProps {
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  variant?: "default" | "premium" | "gradient";
  hover?: boolean;
}

const BankingCard = ({ 
  title, 
  description, 
  children, 
  className, 
  variant = "default",
  hover = false 
}: BankingCardProps) => {
  const cardVariants = {
    default: "card-banking",
    premium: "card-premium",
    gradient: "bg-gradient-hero text-white border-0"
  };

  return (
    <Card 
      className={cn(
        cardVariants[variant],
        hover && "hover:shadow-banking hover:-translate-y-1 cursor-pointer",
        "transition-banking",
        className
      )}
    >
      {(title || description) && (
        <CardHeader>
          {title && (
            <CardTitle className={cn(
              "text-lg font-semibold",
              variant === "gradient" ? "text-white" : "text-card-foreground"
            )}>
              {title}
            </CardTitle>
          )}
          {description && (
            <CardDescription className={cn(
              variant === "gradient" ? "text-white/80" : "text-muted-foreground"
            )}>
              {description}
            </CardDescription>
          )}
        </CardHeader>
      )}
      <CardContent className={title || description ? "" : "p-6"}>
        {children}
      </CardContent>
    </Card>
  );
};

export default BankingCard;