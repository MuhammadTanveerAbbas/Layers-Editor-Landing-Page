import Image from "next/image";
import Tag from "@/components/Tag";
import { Check } from "lucide-react";
import avatar1 from "@/assets/images/avatar-ashwin-santiago.jpg";
import avatar2 from "@/assets/images/avatar-florence-shaw.jpg";

const points = [
    "Comment on any layer, at any zoom level",
    "Resolve a thread without losing its history",
    "See who is in the file before you share it",
];

const threads = [
    {
        pin: "1",
        pinClass: "bg-lime-400 text-neutral-950",
        avatar: avatar1,
        name: "Ashwin",
        text: "Can we tighten this headline?",
        resolved: true,
    },
    {
        pin: "2",
        pinClass: "bg-blue-500 text-white",
        avatar: avatar2,
        name: "Florence",
        text: "Done. Moved it up 8px.",
        resolved: false,
    },
];

export default function Collaboration() {
    return (
        <section className="py-16 sm:py-24">
            <div className="container">
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <Tag>Collaboration</Tag>
                        <h2 className="mt-6 text-3xl font-medium text-balance sm:text-4xl md:text-5xl">
                            Feedback where the{" "}
                            <span className="text-lime-400">work lives</span>
                        </h2>
                        <p className="mt-4 text-base text-white/60 sm:text-lg">
                            Leave a comment on the exact frame, resolve it when
                            it is done, and keep the thread next to the pixels
                            instead of in a chat app.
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

                    <div className="rounded-2xl border border-white/10 bg-neutral-900 p-3 sm:rounded-3xl sm:p-5">
                        {/* Canvas with pins */}
                        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-neutral-950 p-4 sm:p-5">
                            <div className="space-y-2 pr-10">
                                <div className="h-2.5 w-3/4 rounded-full bg-white/60" />
                                <div className="h-2.5 w-1/2 rounded-full bg-white/25" />
                                <div className="mt-3 h-1.5 w-2/3 rounded-full bg-white/15" />
                                <div className="h-1.5 w-1/2 rounded-full bg-white/15" />
                                <div className="flex gap-2 pt-2">
                                    <div className="h-5 w-12 rounded-full bg-lime-400" />
                                    <div className="h-5 w-9 rounded-full border border-white/15" />
                                </div>
                            </div>
                            <span className="absolute right-4 top-4 flex size-6 items-center justify-center rounded-full rounded-bl-none bg-lime-400 text-[11px] font-semibold text-neutral-950">
                                1
                            </span>
                            <span className="absolute bottom-4 right-12 flex size-6 items-center justify-center rounded-full rounded-bl-none bg-blue-500 text-[11px] font-semibold text-white">
                                2
                            </span>
                        </div>

                        {/* Comment thread */}
                        <div className="mt-3 space-y-2 sm:mt-4 sm:space-y-3">
                            {threads.map(
                                ({ pin, pinClass, avatar, name, text, resolved }) => (
                                    <div
                                        key={pin}
                                        className="rounded-xl border border-white/10 bg-neutral-950/60 p-3"
                                    >
                                        <div className="flex items-center gap-2">
                                            <Image
                                                src={avatar}
                                                alt=""
                                                className="size-6 rounded-full object-cover"
                                            />
                                            <span className="text-xs font-medium">
                                                {name}
                                            </span>
                                            {resolved && (
                                                <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-white/40">
                                                    Resolved
                                                </span>
                                            )}
                                            <span
                                                className={`ml-auto flex size-5 items-center justify-center rounded-full text-[10px] font-semibold ${pinClass}`}
                                            >
                                                {pin}
                                            </span>
                                        </div>
                                        <p className="mt-2 text-sm text-white/60">
                                            {text}
                                        </p>
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
