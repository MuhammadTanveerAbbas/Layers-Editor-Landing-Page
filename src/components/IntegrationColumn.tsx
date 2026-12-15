"use client";

import { Fragment } from "react";
import Image from "next/image";
import { type IntegrationsType } from "@/sections/Integrations";
import { twMerge } from "tailwind-merge";

const IntegrationColumn = (props: {
    integrations: IntegrationsType;
    className?: string;
    reverse?: boolean;
}) => {
    const { integrations, className, reverse } = props;
    return (
        <div
            className={twMerge(
                "marquee-y marquee-anim flex flex-col gap-4 pb-4",
                reverse && "marquee-y-reverse",
                className
            )}
        >
            {Array.from({ length: 2 }).map((_, copyIndex) => (
                <Fragment key={copyIndex}>
                    {integrations.map((integration) => (
                        <div
                            key={integration.name}
                            aria-hidden={copyIndex === 1 ? "true" : undefined}
                            className="rounded-2xl border border-white/10 bg-neutral-900 p-5 transition-colors hover:border-white/25 sm:rounded-3xl sm:p-6"
                        >
                            <div className="flex justify-center">
                                <Image
                                    className="size-14 object-contain sm:size-20"
                                    src={integration.icon}
                                    alt={`${integration.name} icon`}
                                />
                            </div>
                            <h3 className="mt-4 text-center text-xl sm:mt-6 sm:text-2xl">
                                {integration.name}
                            </h3>
                            <p className="mt-1 text-center text-sm text-white/50 sm:mt-2 sm:text-base">
                                {integration.description}
                            </p>
                        </div>
                    ))}
                </Fragment>
            ))}
        </div>
    );
};

export default IntegrationColumn;
