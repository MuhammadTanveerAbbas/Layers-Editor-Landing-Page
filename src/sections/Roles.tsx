import Tag from "@/components/Tag";
import { Code2, Megaphone, PenTool, Users } from "lucide-react";

const roles = [
    {
        name: "Designers",
        description:
            "Sketch, refine and present in one file, with smart guides that keep spacing honest.",
        Icon: PenTool,
    },
    {
        name: "Developers",
        description:
            "Inspect spacing, type and copy straight from the canvas instead of asking for a redline.",
        Icon: Code2,
    },
    {
        name: "Product teams",
        description:
            "Review the real thing, not a screenshot of it, and leave notes on the exact frame.",
        Icon: Users,
    },
    {
        name: "Marketers",
        description:
            "Turn a finished page into a campaign without waiting on an export queue.",
        Icon: Megaphone,
    },
];

export default function Roles() {
    return (
        <section className="py-16 sm:py-24">
            <div className="container">
                <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
                    <div>
                        <Tag>Who it&apos;s for</Tag>
                        <h2 className="mt-6 text-3xl font-medium text-balance sm:text-4xl md:text-5xl">
                            One file for the{" "}
                            <span className="text-lime-400">whole team</span>
                        </h2>
                        <p className="mt-4 max-w-md text-base text-white/60 sm:text-lg">
                            Designers, developers and the people in between can
                            work on the same page without exporting anything.
                        </p>
                    </div>

                    <ul className="divide-y divide-white/10 border-y border-white/10">
                        {roles.map(({ name, description, Icon }, index) => (
                            <li
                                key={name}
                                className="group flex items-start gap-4 py-5 sm:gap-6 sm:py-6"
                            >
                                <span className="mt-1 w-6 flex-shrink-0 text-xs text-white/30 transition-colors group-hover:text-lime-400">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <Icon
                                    size={20}
                                    aria-hidden="true"
                                    className="mt-0.5 flex-shrink-0 text-white/40 transition-colors group-hover:text-white"
                                />
                                <div>
                                    <h3 className="text-lg font-medium">
                                        {name}
                                    </h3>
                                    <p className="mt-1 text-sm text-white/50 sm:text-base">
                                        {description}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
