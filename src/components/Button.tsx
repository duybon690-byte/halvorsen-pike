import type { ReactNode } from "react";

type Variant = "solid" | "ghost";

const base =
  "inline-block cursor-pointer border border-ink px-[26px] py-[14px] text-[15px] font-semibold no-underline transition duration-200";

const variants: Record<Variant, string> = {
  solid: "bg-ink text-white hover:bg-ink-2",
  ghost: "bg-transparent text-ink hover:bg-ink hover:text-white",
};

function classes(variant: Variant, className?: string) {
  return [base, variants[variant], className].filter(Boolean).join(" ");
}

type LinkButton = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

type NativeButton = {
  href?: undefined;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit" | "reset";
};

export function Button(props: LinkButton | NativeButton) {
  const variant = props.variant ?? "solid";
  const className = classes(variant, props.className);

  if (props.href !== undefined) {
    return (
      <a href={props.href} className={className}>
        {props.children}
      </a>
    );
  }

  return (
    <button type={props.type ?? "button"} className={className}>
      {props.children}
    </button>
  );
}
