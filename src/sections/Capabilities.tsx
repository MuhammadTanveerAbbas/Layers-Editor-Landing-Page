import Tag from "@/components/Tag";
import { Check, Code2, PenTool, Users } from "lucide-react";

const groups = [
    {
        title: "Canvas",
        Icon: PenTool,
        items: ["Infinite canvas", "Smart guides", "Auto layout", "Components"],
    },
    {
        title: "Together",
        Icon: Users,
        items: ["Real-time editing", "Comments", "Version history"],
    },
    {
        title: "Handoff",
        Icon: Code2,
        items: ["Code preview", "Asset library", "Design tokens"],
    },
];

export default function Capabilities() {
    return (
        <section id="capabilities" className="py-16 sm:py-24">
            <div className="container">
                <div className="flex justify-center">
                    <Tag>The kit</Tag>
                </div>
                <h2 className="mx-auto mt-6 max-w-2xl text-center text-3xl font-medium text-balance sm:text-4xl md:text-5xl lg:text-6xl">
                    Everything in the <span className="text-lime-400">box</span>
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-center text-base text-white/60 sm:text-lg">
                    The pieces you reach for every day, already in the file.
                </p>

                <div className="mt-10 grid gap-10 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
                    {groups.map(({ title, Icon, items }) => (
                        <div key={title}>
                            <h3 className="flex items-center gap-2 text-sm font-medium text-white">
                                <Icon
                                    size={16}
                                    aria-hidden="true"
                                    className="text-lime-400"
                                />
                                {title}
                            </h3>
                            <ul className="mt-4 space-y-3 border-t border-white/10 pt-4">
                                {items.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-center gap-2 text-sm text-white/60 sm:text-base"
                                    >
                                        <Check
                                            size={16}
                                            aria-hidden="true"
                                            className="flex-shrink-0 text-white/30"
                                        />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
