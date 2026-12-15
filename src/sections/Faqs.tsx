"use client";

import Tag from "@/components/Tag";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

const faqs = [
  {
    question: "How is Layers different from other design tools?",
    answer:
      "Unlike traditional design tools, Layers prioritizes speed and simplicity without sacrificing power. Our intelligent interface adapts to your workflow, reducing clicks and keeping you in your creative flow.",
  },
  {
    question: "Is there a learning curve?",
    answer:
      "Layers is designed to feel intuitive from day one. Most designers are productive within hours, not weeks. We also provide interactive tutorials and comprehensive documentation to help you get started.",
  },
  {
    question: "How do you handle version control?",
    answer:
      "Every change in Layers is automatically saved and versioned. You can review history, restore previous versions, and create named versions for important milestones.",
  },
  {
    question: "Can I work offline?",
    answer:
      "Yes! Layers includes a robust offline mode. Changes sync automatically when you're back online, so you can keep working anywhere.",
  },
  {
    question: "How does Layers handle collaboration?",
    answer:
      "Layers is built for collaboration. You can invite team members to your projects, share feedback, and work together in real-time.",
  },
];

export default function Faqs() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    // Close if already selected, otherwise open
    setSelectedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faqs" className="py-16 sm:py-24">
      <div className="container">
        <div className="flex justify-center">
          <Tag>FAQs</Tag>
        </div>
        <h2 className="mx-auto mt-6 max-w-xl text-center text-3xl font-medium text-balance sm:text-4xl md:text-5xl lg:text-6xl">
          Questions? We&apos;ve got{" "}
          <span className="text-lime-400">answers</span>
        </h2>

        <div className="mx-auto mt-10 flex max-w-xl flex-col gap-3 sm:mt-12 sm:gap-4">
          {faqs.map((faq, faqIndex) => {
            const isOpen = selectedIndex === faqIndex;
            return (
              <div
                key={faq.question}
                className="rounded-2xl border border-white/10 bg-neutral-900 transition-colors hover:border-white/20"
              >
                <button
                  type="button"
                  onClick={() => handleToggle(faqIndex)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faqIndex}`}
                  className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                >
                  <h3 className="text-base font-medium sm:text-lg">
                    {faq.question}
                  </h3>
                  <Plus
                    size={24}
                    aria-hidden="true"
                    className={twMerge(
                      "flex-shrink-0 text-lime-400 transition duration-300",
                      isOpen && "rotate-45"
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${faqIndex}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm text-white/60 sm:px-6 sm:pb-6 sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
