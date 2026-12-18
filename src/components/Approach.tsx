const steps = [
  {
    n: "I.",
    title: "Discovery",
    body: "Two working sessions to understand your balance sheet, your family and what you want your money to do. We read every statement, trust and return.",
  },
  {
    n: "II.",
    title: "Wealth Blueprint",
    body: "A written plan covering cash flow, tax projections through 2035, estate flows, insurance and liquidity — delivered within 45 days.",
  },
  {
    n: "III.",
    title: "Implementation",
    body: "We consolidate accounts, transition legacy positions tax-efficiently and coordinate document updates with your attorney and CPA.",
  },
  {
    n: "IV.",
    title: "Stewardship",
    body: "Quarterly reviews, an annual tax-planning meeting each October, and a family meeting whenever life changes the plan.",
  },
];

export function Approach() {
  return (
    <section id="approach" className="bg-ink py-[70px] text-[#e7e9ef] min-[961px]:py-[110px]">
      <div className="wrap">
        <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#cdb184]">
          The Halvorsen Pike approach
        </span>
        <h2 className="mt-3.5 max-w-[720px] text-[clamp(36px,3.6vw,50px)] text-white">
          A plan first. A portfolio second. A relationship throughout.
        </h2>
        <ol className="mt-14 grid list-none grid-cols-1 gap-10 min-[601px]:grid-cols-2 min-[961px]:grid-cols-4">
          {steps.map((step) => (
            <li key={step.n} className="border-t border-[#3a4766] pt-6">
              <span className="font-serif text-[22px] font-medium italic text-[#cdb184]">
                {step.n}
              </span>
              <h3 className="mt-2 mb-3 text-[26px] text-white">{step.title}</h3>
              <p className="text-[15.5px] text-[#b8bfcf]">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
