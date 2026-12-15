"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Frame,
  MousePointer2,
  PenTool,
  Square,
  Type,
} from "lucide-react";
import Button from "@/components/Button";
import Pointer from "@/components/Pointer";
import cursorImage from "@/assets/images/cursor-you.svg";
import avatar1 from "@/assets/images/avatar-ashwin-santiago.jpg";
import avatar2 from "@/assets/images/avatar-florence-shaw.jpg";
import avatar3 from "@/assets/images/avatar-lula-meyers.jpg";

const layers = [
  { name: "Hero", x: 120, y: 64, w: 320, h: 180, fill: "#a3e635", fillName: "Lime" },
  { name: "Navbar", x: 0, y: 0, w: 390, h: 56, fill: "#ffffff", fillName: "White" },
  { name: "CTA Button", x: 24, y: 212, w: 128, h: 40, fill: "#a3e635", fillName: "Lime" },
  { name: "Image", x: 160, y: 212, w: 40, h: 40, fill: "#ffffff", fillName: "White" },
];

const tools = [
  { Icon: MousePointer2, active: true },
  { Icon: Frame, active: false },
  { Icon: Square, active: false },
  { Icon: Type, active: false },
  { Icon: PenTool, active: false },
];

const ringTransition = { type: "spring", stiffness: 350, damping: 32 } as const;

// The lime selection box hops between canvas elements as you pick layers.
function SelectionRing() {
  return (
    <motion.span
      layoutId="canvas-selection"
      transition={ringTransition}
      className="pointer-events-none absolute -inset-1.5 rounded-md border border-lime-400"
    >
      <span className="absolute -left-0.5 -top-0.5 size-1.5 rounded-[1px] bg-lime-400" />
      <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-[1px] bg-lime-400" />
      <span className="absolute -bottom-0.5 -left-0.5 size-1.5 rounded-[1px] bg-lime-400" />
      <span className="absolute -bottom-0.5 -right-0.5 size-1.5 rounded-[1px] bg-lime-400" />
    </motion.span>
  );
}

export default function Hero() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedLayer, setSelectedLayer] = useState("Hero");

  const activeLayer =
    layers.find((layer) => layer.name === selectedLayer) ?? layers[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const properties = [
    { label: "X", value: activeLayer.x },
    { label: "Y", value: activeLayer.y },
    { label: "W", value: activeLayer.w },
    { label: "H", value: activeLayer.h },
  ];

  const layerButtonClass = (isActive: boolean) =>
    isActive
      ? "relative flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-lime-300"
      : "relative flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-white/50 transition-colors hover:text-white/80";

  return (
    <section
      className="overflow-x-clip py-12 sm:py-20 lg:py-24"
      style={{ cursor: `url(${cursorImage.src}), auto` }}
    >
      <div className="container relative">
        {/* Collaborator cursors, desktop only */}
        <motion.div
          initial={{ opacity: 0, x: -160, y: 60 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          className="absolute left-2 top-40 hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Pointer name="Andrea" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 160, y: 60 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 1.2 }}
          className="absolute right-14 top-24 hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.6,
            }}
          >
            <Pointer color="red" name="Brew" />
          </motion.div>
        </motion.div>

        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-lime-400/40 bg-lime-400/10 px-3 py-1 text-sm font-medium text-lime-300">
            <span aria-hidden="true">&#10038;</span>
            Design, test and share in one file
          </div>
        </div>

        <h1 className="mx-auto mt-6 max-w-4xl text-center text-4xl font-medium text-balance sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
          Impactful design, created effortlessly
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-center text-base text-white/60 text-pretty sm:mt-8 sm:text-lg md:text-xl">
          Design tools shouldn&apos;t slow you down. Create, prototype and test
          with ease.
        </p>

        <form
          id="signup"
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex w-full max-w-lg items-center gap-2 rounded-full border border-white/20 p-1.5 pl-4 transition-colors focus-within:border-lime-400/70 sm:mt-10"
        >
          <label htmlFor="email" className="sr-only">
            Email address
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            autoComplete="email"
            className="min-h-11 min-w-0 flex-1 bg-transparent py-2 text-sm text-white placeholder:text-white/40 focus:outline-none sm:text-base"
          />
          <Button
            type="submit"
            variant="primary"
            size="sm"
            disabled={submitted}
            className="shrink-0 whitespace-nowrap rounded-full"
          >
            {submitted ? "You're in" : "Sign Up"}
          </Button>
        </form>

        <p
          id="signup-status"
          role="status"
          aria-live="polite"
          className="mx-auto mt-3 min-h-5 max-w-lg text-center text-sm text-lime-400"
        >
          {submitted ? "Thanks. You're on the list." : ""}
        </p>

        {/* Editor preview: pick a layer and the selection follows it */}
        <div
          role="group"
          aria-label="Editor preview"
          className="mx-auto mt-10 max-w-4xl select-none sm:mt-14"
        >
          <div className="overflow-hidden rounded-xl border border-white/10 bg-neutral-900 shadow-2xl shadow-black/40 sm:rounded-2xl">
            {/* Window bar */}
            <div
              aria-hidden="true"
              className="flex items-center gap-3 border-b border-white/10 px-3 py-2.5 sm:px-4"
            >
              <div className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
              </div>
              <span className="truncate text-xs text-white/40">
                Layers / Marketing site
              </span>
              <div className="ml-auto flex items-center gap-2.5">
                <div className="hidden -space-x-1.5 sm:flex">
                  {[avatar1, avatar2, avatar3].map((avatar, index) => (
                    <Image
                      key={index}
                      src={avatar}
                      alt=""
                      className="size-5 rounded-full border border-neutral-900 object-cover"
                    />
                  ))}
                </div>
                <span className="hidden rounded-md border border-white/10 px-2 py-0.5 text-[11px] text-white/50 sm:inline">
                  100%
                </span>
                <span className="rounded-md bg-lime-400 px-2.5 py-1 text-[11px] font-semibold text-neutral-950">
                  Share
                </span>
              </div>
            </div>

            {/* Toolbar */}
            <div
              aria-hidden="true"
              className="flex items-center gap-1 border-b border-white/10 px-2 py-1.5"
            >
              {tools.map(({ Icon, active }, index) => (
                <span
                  key={index}
                  className={
                    active
                      ? "flex size-7 items-center justify-center rounded-md bg-lime-400/15 text-lime-400"
                      : "flex size-7 items-center justify-center rounded-md text-white/40"
                  }
                >
                  <Icon size={14} />
                </span>
              ))}
              <span className="ml-auto hidden text-[10px] text-white/30 sm:inline">
                Ready
              </span>
            </div>

            {/* Layers strip, phones only */}
            <div className="flex gap-1 overflow-x-auto border-b border-white/10 p-2 sm:hidden">
              {layers.map((layer) => {
                const isActive = layer.name === selectedLayer;
                return (
                  <button
                    key={layer.name}
                    type="button"
                    onClick={() => setSelectedLayer(layer.name)}
                    aria-pressed={isActive}
                    className={
                      isActive
                        ? "shrink-0 rounded-md bg-lime-400/15 px-2.5 py-1.5 text-[11px] text-lime-300"
                        : "shrink-0 rounded-md px-2.5 py-1.5 text-[11px] text-white/50"
                    }
                  >
                    {layer.name}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] lg:grid-cols-[160px_1fr_150px]">
              {/* Layers panel */}
              <div className="hidden border-r border-white/10 p-3 sm:block">
                <p className="px-2 pb-2 text-[11px] text-white/30">Layers</p>
                <ul className="space-y-0.5 text-xs">
                  {layers.map((layer) => {
                    const isActive = layer.name === selectedLayer;
                    return (
                      <li key={layer.name}>
                        <button
                          type="button"
                          onClick={() => setSelectedLayer(layer.name)}
                          aria-pressed={isActive}
                          className={layerButtonClass(isActive)}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="layer-highlight"
                              transition={ringTransition}
                              className="absolute inset-0 rounded-md bg-lime-400/15"
                            />
                          )}
                          <span className="relative size-1.5 rounded-full bg-current" />
                          <span className="relative">{layer.name}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Canvas */}
              <div
                aria-hidden="true"
                className="relative aspect-[16/11] bg-neutral-950 p-4 sm:aspect-[16/10] sm:p-6"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, rgba(255,255,255,0.09) 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                }}
              >
                <div className="relative mx-auto flex h-full w-full max-w-[300px] flex-col justify-between rounded-lg border border-white/10 bg-neutral-900 p-3 sm:p-4">
                  {/* Navbar row */}
                  <div className="relative flex items-center justify-between">
                    <div className="h-1.5 w-6 rounded-full bg-lime-400" />
                    <div className="flex gap-1">
                      <div className="h-1 w-3 rounded-full bg-white/25" />
                      <div className="h-1 w-3 rounded-full bg-white/25" />
                      <div className="h-1 w-3 rounded-full bg-white/25" />
                    </div>
                    {selectedLayer === "Navbar" && <SelectionRing />}
                  </div>

                  {/* Hero block */}
                  <div className="relative space-y-1.5 py-2">
                    <div className="h-2.5 w-3/4 rounded-full bg-white/70" />
                    <div className="h-2.5 w-1/2 rounded-full bg-white/70" />
                    <div className="h-1 w-2/3 rounded-full bg-white/15" />
                    {selectedLayer === "Hero" && <SelectionRing />}
                  </div>

                  {/* Button and image */}
                  <div className="flex items-center gap-2">
                    <div className="relative h-5 w-14 rounded-full bg-lime-400">
                      {selectedLayer === "CTA Button" && <SelectionRing />}
                    </div>
                    <div className="relative size-5 rounded bg-white/15">
                      {selectedLayer === "Image" && <SelectionRing />}
                    </div>
                  </div>
                </div>

                <div className="absolute right-2 top-1/3">
                  <Pointer color="red" name="Brew" />
                </div>
                <div className="absolute bottom-6 left-2">
                  <Pointer name="Andrea" />
                </div>
              </div>

              {/* Properties panel */}
              <div
                aria-hidden="true"
                className="hidden border-l border-white/10 p-3 lg:block"
              >
                <p className="px-1 pb-2 text-[11px] text-white/30">Design</p>
                <motion.div
                  key={selectedLayer}
                  initial={{ opacity: 0.3 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-1.5 text-[11px]"
                >
                  {properties.map((property) => (
                    <div
                      key={property.label}
                      className="flex items-center justify-between rounded-md bg-white/5 px-2 py-1.5"
                    >
                      <span className="text-white/40">{property.label}</span>
                      <span className="text-white/70">{property.value}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between rounded-md bg-white/5 px-2 py-1.5">
                    <span className="text-white/40">Fill</span>
                    <span className="flex items-center gap-1.5 text-white/70">
                      <span
                        className="size-2.5 rounded-sm"
                        style={{ backgroundColor: activeLayer.fill }}
                      />
                      {activeLayer.fillName}
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Status bar */}
            <div
              aria-hidden="true"
              className="flex items-center justify-between border-t border-white/10 px-3 py-1.5 text-[10px] text-white/30"
            >
              <span>390 × 240</span>
              <span className="hidden sm:inline">Smart guides on</span>
              <span>100%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
