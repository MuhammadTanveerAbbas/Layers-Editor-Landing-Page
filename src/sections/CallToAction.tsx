"use client";

import { AnimationPlaybackControls, motion, useAnimate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { twMerge } from "tailwind-merge";

export default function CallToAction() {
  const animation = useRef<AnimationPlaybackControls | null>(null);
  const [scope, animate] = useAnimate();
  const [slowDownAnimation, setSlowDownAnimation] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!scope.current || prefersReducedMotion) return;

    const controls = animate(
      scope.current,
      { x: "-50%" },
      {
        duration: 30,
        ease: "linear",
        repeat: Infinity,
      }
    );

    animation.current = controls;

    return () => {
      controls?.stop?.();
    };
  }, [animate, scope, prefersReducedMotion]);

  useEffect(() => {
    if (!animation.current) return;
    animation.current.speed = slowDownAnimation ? 0.5 : 1;
  }, [slowDownAnimation]);

  return (
    <section className="py-16 sm:py-24">
      <h2 className="sr-only">Give Layers a try</h2>
      <a href="#signup" aria-label="Give Layers a try" className="block">
        <div className="flex overflow-x-clip p-4">
        <motion.div
          ref={scope}
          aria-hidden="true"
          className="flex flex-none gap-8 pr-8 text-5xl font-medium sm:gap-16 sm:pr-16 sm:text-7xl md:text-8xl"
          onMouseEnter={() => setSlowDownAnimation(true)}
          onMouseLeave={() => setSlowDownAnimation(false)}
        >
          {Array.from({ length: 10 }).map((_, index) => (
            <div key={index} className="flex items-center gap-8 sm:gap-16">
              <span className="text-5xl text-lime-400 sm:text-7xl">
                &#10038;
              </span>
              <span
                className={twMerge(
                  "transition-colors duration-300",
                  slowDownAnimation && "text-lime-400"
                )}
              >
                Give it a Try
              </span>
            </div>
          ))}
        </motion.div>
        </div>
      </a>
    </section>
  );
}
