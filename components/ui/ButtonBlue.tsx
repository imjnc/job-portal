import { Button } from "./button";
import { cn } from "@/lib/utils";
import React from "react";

interface ButtonBlueProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const ButtonBlue = ({ children, className, ...props }: ButtonBlueProps) => {
    return (
        <Button {...props} className={cn("w-full h-12 rounded-sm bg-blue-700 hover:bg-blue-800 text-lg font-semibold transition-all flex items-center justify-center gap-2", className)}>
            {children}
        </Button>
    )
}

export default ButtonBlue;