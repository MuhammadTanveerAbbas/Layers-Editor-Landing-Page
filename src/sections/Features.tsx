"use client";

import FeatureCard from "@/components/FeatureCard";
import Tag from "@/components/Tag";
import avatar1 from "@/assets/images/avatar-ashwin-santiago.jpg";
import avatar2 from "@/assets/images/avatar-florence-shaw.jpg";
import avatar3 from "@/assets/images/avatar-lula-meyers.jpg";
import Image from "next/image";
import Avatar from "@/components/Avatar";
import { Ellipsis } from "lucide-react";
import Key from "@/components/Key";
import { motion, type Variants } from "framer-motion";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

const features = [
  "Asset Library",
  "Code Preview",
  "Flow Mode",
  "Smart Sync",
  "Auto Layout",
  "Fast Search",
  "Smart Guides",
];

const parentVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Features() {
  // Press Shift, Alt or C anywhere on the page and the matching key answers.
  const [pressedKeys, setPressedKeys] = useState<string[]>([]);

  useEffect(() => {
    const isTyping = (target: EventTarget | null) =>
      target instanceof HTMLElement &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable);

    const onKeyDown = (event: KeyboardEvent) => {
      if (isTyping(event.target)) return;
      const key = event.key.toLowerCase();
      if (!["shift", "alt", "c"].includes(key)) return;
      setPressedKeys((prev) => (prev.includes(key) ? prev : [...prev, key]));
    };

    const onKeyUp = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      setPressedKeys((prev) => prev.filter((pressed) => pressed !== key));
    };

    const onBlur = () => setPressedKeys([]);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  const keyState = (key: string) =>
    twMerge(
      "transition-[transform,outline-color] duration-300",
      "group-hover:translate-y-1 group-hover:outline-lime-400",
      pressedKeys.includes(key) && "translate-y-1 outline-lime-400"
    );

  return (
    <section id="features" className="py-16 sm:py-24">
      <div className="container">
        <div className="flex justify-center">
          <Tag>Features</Tag>
        </div>
        <h2 className="mx-auto mt-6 max-w-2xl text-center text-3xl font-medium text-balance sm:text-4xl md:text-5xl lg:text-6xl">
          Where power meets <span className="text-lime-400">simplicity</span>
        </h2>
        <motion.div
          variants={parentVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 md:grid-cols-4 lg:grid-cols-3 lg:gap-8">
            <motion.div
              variants={cardVariants}
              className="h-full md:col-span-2 lg:col-span-1"
            >
              <FeatureCard
                title="Real-time collaboration"
                description="Work together seamlessly with conflict-free team editing"
              >
                <div className="flex aspect-video items-center justify-center">
                  <Avatar className="z-40">
                    <Image
                      src={avatar1}
                      alt="Ashwin Santiago"
                      className="size-full rounded-full object-cover"
                    />
                  </Avatar>
                  <Avatar className="-ml-6 z-30 border-indigo-500">
                    <Image
                      src={avatar2}
                      alt="Florence Shaw"
                      className="size-full rounded-full object-cover"
                    />
                  </Avatar>
                  <Avatar className="-ml-6 z-20 border-amber-500">
                    <Image
                      src={avatar3}
                      alt="Lula Meyers"
                      className="size-full rounded-full object-cover"
                    />
                  </Avatar>
                  <Avatar className="-ml-6 z-10 border-transparent">
                    <div className="flex size-full items-center justify-center rounded-full bg-neutral-700">
                      <Ellipsis size={30} aria-hidden="true" />
                    </div>
                  </Avatar>
                </div>
              </FeatureCard>
            </motion.div>

            <motion.div
              variants={cardVariants}
              className="h-full md:col-span-2 lg:col-span-1"
            >
              <FeatureCard
                title="Interactive prototyping"
                description="Engage your clients with prototypes that react to user actions"
                className="group transition duration-500"
              >
                <div className="flex aspect-video items-center justify-center">
                  <p className="text-center text-2xl font-extrabold text-white/20 transition duration-500 group-hover:text-white/40 sm:text-4xl">
                    We&apos;ve achieved{" "}
                    <span className="text-lime-400">incredible</span> growth
                    this year
                  </p>
                </div>
              </FeatureCard>
            </motion.div>

            <motion.div
              variants={cardVariants}
              className="h-full md:col-span-2 md:col-start-2 lg:col-span-1 lg:col-start-auto"
            >
              <FeatureCard
                title="Keyboard quick actions"
                description="Powerful commands to design quickly"
                className="group"
              >
                <div className="flex aspect-video items-center justify-center gap-3 sm:gap-4">
                  <Key
                    className={twMerge(
                      "w-24 outline outline-2 outline-transparent outline-offset-2 sm:w-28",
                      keyState("shift")
                    )}
                  >
                    shift
                  </Key>
                  <Key
                    className={twMerge(
                      "outline outline-2 outline-transparent outline-offset-2 group-hover:delay-150",
                      keyState("alt")
                    )}
                  >
                    alt
                  </Key>
                  <Key
                    className={twMerge(
                      "outline outline-2 outline-transparent outline-offset-2 group-hover:delay-300",
                      keyState("c")
                    )}
                  >
                    C
                  </Key>
                </div>
              </FeatureCard>
            </motion.div>
          </div>
        </motion.div>

        <div className="mx-auto mt-10 max-w-3xl space-y-2 sm:mt-12">
          {[features.slice(0, 4), features.slice(4)].map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {row.map((feature) => (
                <div
                  key={feature}
                  className="group inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-neutral-900 px-3 py-1.5 transition duration-300 hover:-translate-y-0.5 hover:border-white/25 sm:gap-3 sm:px-5 sm:py-2"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex size-5 items-center justify-center rounded-full bg-lime-400 text-xl text-neutral-900 transition duration-500 group-hover:rotate-45"
                  >
                    &#10038;
                  </span>
                  <span className="text-sm font-medium sm:text-base md:text-lg">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
