"use client";

import { ReactLenis } from "lenis/react";

// Smooth wheel scrolling for the whole page.
// Lenis respects prefers-reduced-motion by itself: when it is set, scrolling
// stays 1:1 with the input device and anchor jumps are instant.
export default function SmoothScroll({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ReactLenis root options={{ anchors: true }}>
            {children}
        </ReactLenis>
    );
}
