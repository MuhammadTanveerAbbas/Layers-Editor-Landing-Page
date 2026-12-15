"use client";

import Tag from "@/components/Tag";
import {
    useMotionValueEvent,
    useScroll,
    useTransform,
} from "framer-motion";
import { useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

const text = `You're racing to create exceptional work, but traditional design tools slow you down with unnecessary complexity and steep learning curves.`;
const words = text.split(" ");

export default function Introduction() {
    const scrollTarget = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: scrollTarget,
        offset: ["start end", "end end"],
    });

    const [currentWord, setCurrentWord] = useState(0);

    const wordIndex = useTransform(
        scrollYProgress,
        [0, 1],
        [0, words.length]
    );

    useMotionValueEvent(wordIndex, "change", (latest) => {
        setCurrentWord(Math.floor(latest));
    });

    return (
        <section className="py-20 sm:py-28 lg:py-40">
            <div className="container">
                <div className="sticky top-24 md:top-28">
                    <div className="flex justify-center">
                        <Tag>Why Layers</Tag>
                    </div>
                    <p className="mx-auto mt-8 max-w-5xl text-center text-2xl font-medium text-balance sm:mt-10 sm:text-4xl md:text-5xl lg:text-6xl">
                        <span>Your creative process deserves better.&nbsp;</span>
                        <span className="text-white/15">
                            {words.map((word, wordPosition) => (
                                <span
                                    key={wordPosition}
                                    className={twMerge(
                                        "text-white/15 transition duration-500",
                                        wordPosition < currentWord && "text-white"
                                    )}
                                >{`${word} `}</span>
                            ))}
                        </span>
                        <span className="block text-lime-400">
                            That&apos;s why we built Layers.
                        </span>
                    </p>
                </div>
                <div
                    ref={scrollTarget}
                    aria-hidden="true"
                    className="h-[80vh] sm:h-[120vh] lg:h-[150vh]"
                ></div>
            </div>
        </section>
    );
}
