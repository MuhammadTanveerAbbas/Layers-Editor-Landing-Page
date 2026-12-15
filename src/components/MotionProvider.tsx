"use client";

import { MotionConfig } from "framer-motion";

// Turns off transform animations for people who ask the system to reduce motion.
export default function MotionProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
