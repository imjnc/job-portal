import { cn } from "@/lib/utils";
import { ReactNode } from "react";

const H1 = ({ children, className }: { children: ReactNode; className?: string }) => {
    return (
        <h1 className={cn("text-3xl font-semibold tracking-tight", className)}>{children}</h1>
    )
}

export default H1;