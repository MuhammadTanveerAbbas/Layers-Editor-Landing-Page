import { HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

const Tag = (props: HTMLAttributes<HTMLDivElement>) => {
    const { className, children } = props;

    return (
        <div
            className={twMerge(
                "inline-flex items-center gap-2 rounded-full border border-lime-400 px-3 py-1 uppercase text-lime-400",
                className
            )}
        >
            <span aria-hidden="true">&#10038;</span>
            <span className="text-xs sm:text-sm">{children}</span>
        </div>
    );
};

export default Tag;
