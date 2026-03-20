import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
{/* <import>LiveClass</import> */}
// 
interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  features: string[];
  buttonText: string;
  variant?: "primary" | "secondary" | "accent";
}

const FeatureCard = ({ 
  title, 
  description, 
  icon, 
  features, 
  buttonText, 
  variant = "primary" 
}: FeatureCardProps) => {
  const getVariantClasses = () => {
    switch (variant) {
      case "secondary":
        return "border-secondary/20 hover:border-secondary/40 hover:shadow-glow";
      case "accent":
        return "border-accent/20 hover:border-accent/40 hover:shadow-glow";
      default:
        return "border-primary/20 hover:border-primary/40 hover:shadow-glow";
    }
  };

  return (
    <div className={`bg-card rounded-xl p-6 border-2 transition-all duration-300 hover:scale-105 ${getVariantClasses()}`}>
      {/* Icon */}
      <div className="mb-6">
        <img
          src={icon}
          alt={title}
          className="w-16 h-16 rounded-lg object-cover"
        />
      </div>

      {/* Content */}
      <h3 className="text-2xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>

      {/* Features List */}
      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <div className={`w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0 ${
              variant === "secondary" ? "bg-secondary" : 
              variant === "accent" ? "bg-accent" : "bg-primary"
            }`}></div>
            <span className="text-foreground">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <Button 
        variant={variant === "secondary" ? "secondary" : variant === "accent" ? "accent" : "default"}
        className="w-full group"
      >
        {buttonText}
        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
      </Button>
    </div>
  );
};

export default FeatureCard;