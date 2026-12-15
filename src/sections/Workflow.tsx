"use client";

import Tag from "@/components/Tag";
import { motion } from "framer-motion";
import { PenTool, Play, Share2 } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Design",
    description:
      "Lay out screens with smart guides and auto layout that keep spacing honest.",
    Icon: PenTool,
  },
  {
    number: "02",
    title: "Prototype",
    description:
      "Wire interactions in place and test them with your team before handoff.",
    Icon: Play,
  },
  {
    number: "03",
    title: "Share",
    description:
      "Send a link, collect feedback, and keep everyone on the same file.",
    Icon: Share2,
  },
];

export default function Workflow() {
  return (
    <section id="workflow" className="py-16 sm:py-24">
      <div className="container">
        <div className="flex justify-center">
          <Tag>How it works</Tag>
        </div>
        <h2 className="mx-auto mt-6 max-w-2xl text-center text-3xl font-medium text-balance sm:text-4xl md:text-5xl lg:text-6xl">
          From first frame to{" "}
          <span className="text-lime-400">final sign off</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-base text-white/60 sm:text-lg">
          One file for the whole loop, so nothing gets lost between tools.
        </p>

        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 sm:mt-12 sm:rounded-3xl">
          <ol className="grid divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {steps.map((step, index) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: index * 0.12 }}
                className="group p-6 transition-colors hover:bg-white/[0.03] sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-full border border-lime-400/40 bg-lime-400/10 text-sm font-semibold text-lime-300 transition-colors duration-300 group-hover:bg-lime-400 group-hover:text-neutral-950">
                    {step.number}
                  </span>
                  <step.Icon
                    size={18}
                    aria-hidden="true"
                    className="text-white/30 transition-colors duration-300 group-hover:text-lime-400"
                  />
                  <span className="h-px flex-1 bg-white/10" />
                </div>
                <h3 className="mt-6 text-2xl font-medium">{step.title}</h3>
                <p className="mt-2 text-sm text-white/50 sm:text-base">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
