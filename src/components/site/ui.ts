import { cva } from "class-variance-authority";

export const btn = cva(
  "inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold tracking-[0.08em] uppercase transition-colors rounded-sm cursor-pointer disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-pine text-paper hover:bg-pine-deep",
        brass: "bg-brass text-bark hover:bg-paper",
        outlineLight: "border border-paper/70 text-paper hover:bg-paper hover:text-bark",
        outline: "border border-pine text-pine hover:bg-pine hover:text-paper",
        ghost: "text-pine underline underline-offset-4 decoration-brass hover:decoration-pine px-0",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

