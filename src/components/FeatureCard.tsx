import React from "react";
import { twMerge } from "tailwind-merge";

const FeatureCard = (props: {
    title: string;
    description: string;
    className?: string;
    children?: React.ReactNode;
}) => {
    const { title, description, children, className } = props;

    return (
        <div
            className={twMerge(
                "h-full rounded-2xl border border-white/10 bg-neutral-900 p-5 transition-colors duration-300 hover:border-white/20 sm:rounded-3xl sm:p-6",
                className
            )}
        >
            {children}
            <div>
                <h3 className="mt-5 text-2xl font-medium text-balance sm:mt-6 sm:text-3xl">
                    {title}
                </h3>
                <p className="mt-2 text-sm text-white/50 sm:text-base">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default FeatureCard;
