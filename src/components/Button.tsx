import { ButtonHTMLAttributes } from "react";
import { cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

const classes = cva(
  "inline-flex h-12 items-center justify-center rounded-full border px-6 font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border-lime-400 bg-lime-400 text-neutral-950 hover:border-lime-300 hover:bg-lime-300 active:bg-lime-500",
        secondary:
          "border-white/30 bg-transparent text-white hover:border-white hover:bg-white/10 active:bg-white/20",
      },
      size: {
        sm: "h-11 px-5",
      },
    },
  }
);

const Button = (
  props: {
    variant: "primary" | "secondary";
    size?: "sm";
  } & ButtonHTMLAttributes<HTMLButtonElement>
) => {
  const { variant, className, size, ...rest } = props;

  return (
    <button className={twMerge(classes({ variant, size }), className)} {...rest} />
  );
};

export default Button;
