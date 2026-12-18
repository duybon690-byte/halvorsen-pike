import Image from "next/image";
import { Button } from "@/components/Button";

export function Hero() {
  return (
    <section className="grid min-h-[640px] grid-cols-1 items-stretch min-[961px]:grid-cols-[1.25fr_1fr]">
      <div className="flex flex-col justify-center px-8 py-[60px] min-[961px]:pt-[90px] min-[961px]:pr-16 min-[961px]:pb-20 min-[961px]:pl-[max(32px,calc((100vw-1180px)/2+32px))]">
        <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brass">
          Wealth management for families with $5M+
        </span>
        <h1 className="mt-[18px] mb-6 text-[clamp(44px,5vw,68px)]">
          Significant wealth deserves <em className="text-brass">undivided</em>{" "}
          attention.
        </h1>
        <p className="max-w-[540px] text-[20px] text-ink-2">
          For two decades, Halvorsen Pike has helped New England families,
          founders and senior executives coordinate investments, taxes, estate
          plans and philanthropy under one accountable team — and pass on more
          than money.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Button href="#contact">Schedule a Private Consultation</Button>
          <Button href="#approach" variant="ghost">
            How We Work
          </Button>
        </div>
      </div>
      <figure className="relative min-h-[380px] min-[961px]:h-full">
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80"
          alt="Modern residence with a wide lawn"
          fill
          priority
          sizes="(max-width: 960px) 100vw, 45vw"
          className="object-cover"
        />
        <figcaption className="absolute bottom-0 left-0 z-10 max-w-[320px] border-t-[3px] border-brass bg-paper px-7 py-[22px] text-[14px] text-muted">
          <strong className="block font-serif text-[34px] leading-none font-semibold text-ink">
            1 : 38
          </strong>
          Advisor-to-family ratio. Every relationship is led by a CFP®
          professional and a dedicated associate.
        </figcaption>
      </figure>
    </section>
  );
}
