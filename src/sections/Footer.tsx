import Image from "next/image";
import { ArrowRight, ArrowUp } from "lucide-react";
import siteLogo from "@/assets/images/logo.svg";

const columns = [
    {
        title: "Product",
        links: [
            { href: "#features", label: "Features" },
            { href: "#workflow", label: "How it works" },
            { href: "#integrations", label: "Integrations" },
            { href: "#faqs", label: "FAQs" },
        ],
    },
    {
        title: "Company",
        links: [
            { href: "mailto:hello@layers.example", label: "Contact" },
            { href: "#", label: "Privacy Policy" },
            { href: "#", label: "Terms & Conditions" },
        ],
    },
];

export default function Footer() {
    return (
        <footer className="border-t border-white/10">
            <div className="container py-12 sm:py-16">
                <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-[1.5fr_1fr_1fr]">
                    <div className="col-span-2 lg:col-span-1">
                        <a href="#top" className="inline-block rounded-md">
                            <Image src={siteLogo} alt="Layers logo" />
                        </a>
                        <p className="mt-4 max-w-xs text-sm text-white/50">
                            The design editor that keeps up. One file from the
                            first frame to handoff.
                        </p>
                        <a
                            href="#signup"
                            className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-lime-400 px-5 text-sm font-medium text-neutral-950 transition-colors hover:bg-lime-300"
                        >
                            Get started
                            <ArrowRight size={16} aria-hidden="true" />
                        </a>
                    </div>

                    {columns.map((column) => (
                        <nav
                            key={column.title}
                            aria-label={`Footer ${column.title.toLowerCase()}`}
                        >
                            <h2 className="text-sm font-medium text-white">
                                {column.title}
                            </h2>
                            <ul className="mt-4 space-y-3">
                                {column.links.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="text-sm text-white/50 transition-colors hover:text-white"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>

                <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-white/30">
                        &copy; {new Date().getFullYear()} Layers. All rights
                        reserved.
                    </p>
                    <a
                        href="#top"
                        className="inline-flex items-center gap-1.5 text-xs text-white/40 transition-colors hover:text-white"
                    >
                        Back to top
                        <ArrowUp size={14} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
