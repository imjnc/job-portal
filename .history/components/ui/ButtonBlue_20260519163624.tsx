import { Button } from "./button";
import { ArrowRight } from "lucide-react";

const ButtonBlue = () => {
    return (
        <Button className="w-full h-12 rounded-sm bg-blue-700 hover:bg-blue-800 text-lg font-semibold transition-all flex items-center justify-center gap-2">
            Reset Password <ArrowRight size={20} />
        </Button>
    )
}

export default ButtonBlue;