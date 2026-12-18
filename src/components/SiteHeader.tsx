import { Button } from "@/components/Button";

const links = [
  { href: "#approach", label: "Our Approach" },
  { href: "#services", label: "Services" },
  { href: "#team", label: "Advisors" },
  { href: "#faq", label: "Questions" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-rule bg-paper">
      <div className="wrap flex h-[84px] items-center justify-between gap-4">
        <a href="#top" className="flex flex-col leading-none no-underline">
          <b className="font-serif text-[22px] font-semibold tracking-[0.02em] min-[561px]:text-[28px]">
            Halvorsen Pike
          </b>
          <span className="mt-[5px] text-[10.5px] uppercase tracking-[0.32em] text-muted">
            Private Wealth
          </span>
        </a>
        <nav aria-label="Primary" className="flex items-center gap-[34px] text-[15px]">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden no-underline hover:text-brass min-[961px]:inline"
            >
              {link.label}
            </a>
          ))}
          <Button
            href="#contact"
            className="max-[560px]:px-[14px] max-[560px]:py-[10px] max-[560px]:text-[13px]"
          >
            Schedule a Conversation
          </Button>
        </nav>
      </div>
    </header>
  );
}
