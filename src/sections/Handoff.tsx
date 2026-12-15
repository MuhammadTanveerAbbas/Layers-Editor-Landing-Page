"use client";

import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Tag from "@/components/Tag";
import { Check } from "lucide-react";

const formats = [
    { id: "css", label: "CSS" },
    { id: "json", label: "JSON" },
    { id: "react", label: "React" },
] as const;

type FormatId = (typeof formats)[number]["id"];

const snippets: Record<FormatId, string> = {
    css: `:root {
  --color-ground: #0a0a0a;
  --color-ink: #ffffff;
  --color-accent: #a3e635;
  --radius-card: 16px;
  --space-unit: 4px;
}`,
    json: `{
  "color.ground": "#0a0a0a",
  "color.ink": "#ffffff",
  "color.accent": "#a3e635",
  "radius.card": "16px",
  "space.unit": "4px"
}`,
    react: `import { Button } from "@/ui";

export function Signup() {
  return <Button variant="primary">Get started</Button>;
}`,
};

const points = [
    "Named tokens instead of guessed hex values",
    "Spacing and type come out on the same scale",
    "Assets export at the size they were drawn",
];

// Highlight hex colours and pixel values without pulling in a syntax library.
function CodeLine({ line }: { line: string }) {
    const parts = line.split(/(#[0-9a-fA-F]{3,6}|\d+px)/g);
    return (
        <>
            {parts.map((part, index) =>
                /^(#|\d+px)/.test(part) ? (
                    <span key={index} className="text-lime-300">
                        {part}
                    </span>
                ) : (
                    <span key={index}>{part}</span>
                )
            )}
        </>
    );
}

export default function Handoff() {
    const [active, setActive] = useState<FormatId>("css");

    const handleKeyDown = (event: KeyboardEvent) => {
        const index = formats.findIndex((format) => format.id === active);
        if (event.key === "ArrowRight") {
            event.preventDefault();
            setActive(formats[(index + 1) % formats.length].id);
        }
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            setActive(
                formats[(index - 1 + formats.length) % formats.length].id
            );
        }
    };

    return (
        <section id="handoff" className="py-16 sm:py-24">
            <div className="container">
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <Tag>Handoff</Tag>
                        <h2 className="mt-6 text-3xl font-medium text-balance sm:text-4xl md:text-5xl">
                            What you draw is what{" "}
                            <span className="text-lime-400">they build</span>
                        </h2>
                        <p className="mt-4 text-base text-white/60 sm:text-lg">
                            Spacing, type and colour leave the canvas as named
                            tokens, so the build starts from the same values the
                            design did.
                        </p>
                        <ul className="mt-6 space-y-3">
                            {points.map((point) => (
                                <li
                                    key={point}
                                    className="flex items-start gap-3 text-sm text-white/70 sm:text-base"
                                >
                                    <Check
                                        size={18}
                                        aria-hidden="true"
                                        className="mt-0.5 flex-shrink-0 text-lime-400"
                                    />
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 sm:rounded-3xl">
                        <div
                            role="tablist"
                            aria-label="Export format"
                            onKeyDown={handleKeyDown}
                            className="flex items-center gap-1 border-b border-white/10 p-2"
                        >
                            {formats.map((format) => {
                                const isActive = format.id === active;
                                return (
                                    <button
                                        key={format.id}
                                        type="button"
                                        role="tab"
                                        id={`handoff-tab-${format.id}`}
                                        aria-selected={isActive}
                                        aria-controls={`handoff-panel-${format.id}`}
                                        tabIndex={isActive ? 0 : -1}
                                        onClick={() => setActive(format.id)}
                                        className={
                                            isActive
                                                ? "rounded-md bg-white/10 px-3 py-2 text-xs font-medium text-white"
                                                : "rounded-md px-3 py-2 text-xs text-white/50 transition-colors hover:text-white"
                                        }
                                    >
                                        {format.label}
                                    </button>
                                );
                            })}
                            <span className="ml-auto pr-2 text-[10px] text-white/30">
                                tokens
                            </span>
                        </div>

                        <div className="min-h-[190px] p-4 sm:p-5">
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.pre
                                    key={active}
                                    id={`handoff-panel-${active}`}
                                    role="tabpanel"
                                    aria-labelledby={`handoff-tab-${active}`}
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -6 }}
                                    transition={{ duration: 0.18 }}
                                    className="overflow-x-auto font-mono text-xs leading-6 text-white/60 sm:text-[13px]"
                                >
                                    <code>
                                        {snippets[active]
                                            .split("\n")
                                            .map((line, index) => (
                                                <span
                                                    key={index}
                                                    className="block whitespace-pre"
                                                >
                                                    <CodeLine line={line} />
                                                </span>
                                            ))}
                                    </code>
                                </motion.pre>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
