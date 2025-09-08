import { cva } from "class-variance-authority";

export const ICON_SIZE = 20;

export const buttonStyles = cva(
  "flex items-center justify-center font-semibold h-fit focus:outline-none focus:ring border cursor-pointer disabled:cursor-default",
  {
    variants: {
      intent: {
        primary:
          "rounded-full bg-primary-gray border-primary-gray text-white focus:ring-neutral-300 hover:opacity-90 disabled:opacity-50",
        secondary:
          "rounded-full bg-transparent border-neutral-300 text-neutral-900 focus:ring-neutral-300 hover:bg-neutral-100 disabled:text-neutral-300",
        primarySquare:
          "rounded-xl bg-primary-gray border-primary-gray text-white focus:ring-neutral-300 hover:opacity-90 disabled:opacity-50",
        secondarySquare:
          "rounded-xl bg-transparent border-neutral-300 text-neutral-900 focus:ring-neutral-300 hover:bg-neutral-100 disabled:text-neutral-300",
        link: "bg-transparent border-transparent text-primary-700 focus:ring-transparent hover:text-primary-800 disabled:text-neutral-300 disabled:cursor-default",
      },
      size: {
        sm: "px-3 py-2 text-sm",
        md: "px-4 py-2.5 text-sm",
        lg: "px-5 py-3 text-base",
        xl: "px-6 py-3.5 text-base",
      },
      width: {
        fit: "w-fit",
        full: "w-full flex-1",
      },
    },
    defaultVariants: {
      intent: "primary",
      size: "md",
      width: "fit",
    },
  },
);

export const buttonOnlyIconStyles = cva("px-2", {
  variants: {
    size: {
      sm: "px-2 py-2",
      md: "px-2.5 py-2.5",
      lg: "px-3 py-3",
      xl: "px-3.5 py-3.5",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export const buttonIconStyles = cva("w-5 h-5", {
  variants: {
    intent: {
      primary: "text-white",
      secondary: "text-neutral-900",
      primarySquare: "text-white",
      secondarySquare: "text-neutral-900",
      link: "text-primary-700",
    },
    size: {
      sm: "w-5 h-5",
      md: "w-5 h-5",
      lg: "w-5 h-5",
      xl: "w-6 h-6",
    },
  },
  defaultVariants: {
    size: "md",
  },
});
