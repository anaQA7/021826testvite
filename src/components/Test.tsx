import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import React from "react";

export interface TestProps {
  /** Primary heading text */
  primaryText?: string;
  /** Secondary heading text */
  secondaryText?: string;
  /** Button text */
  buttonText?: string;
  /** Optional click handler for the button */
  onButtonClick?: () => void;
  /** Additional class names for the container */
  className?: string;
}

const Test = ({
  primaryText = "edit text",
  secondaryText = "edit text",
  buttonText = "Continue",
  onButtonClick,
  className = "",
}: TestProps) => {
  return (
    <div className={className}>
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
        {primaryText}
      </h1>
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
        {secondaryText}
      </h1>
      <Button variant="outline" onClick={onButtonClick}>
        {buttonText}
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );
};

export default Test;
