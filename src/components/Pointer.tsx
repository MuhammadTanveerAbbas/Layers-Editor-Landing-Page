import { MousePointer2 } from "lucide-react";
import { twMerge } from "tailwind-merge";

const Pointer = (props: { name: string; color?: "red" | "blue" }) => {
    const { name, color } = props;

    return (
        <div aria-hidden="true" className="select-none">
            <MousePointer2 size={25} className="mb-1" />
            <p
                className={twMerge(
                    "ml-5 inline-flex rounded-full rounded-tl-none bg-blue-500 px-2 text-sm font-bold",
                    color === "red" && "bg-red-500"
                )}
            >
                {name}
            </p>
        </div>
    );
};

export default Pointer;
