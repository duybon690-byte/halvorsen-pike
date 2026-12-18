const questions = [
  {
    q: "Is there a minimum to work with Halvorsen Pike?",
    a: "We generally work with families who have $5 million or more in investable assets, or who expect to after a business sale or equity event. We make exceptions for the adult children of existing clients.",
  },
  {
    q: "How are you paid?",
    a: "We are fee-only. Our annual fee starts at 0.85% on the first $5 million and declines in tiers, with a minimum annual fee of $40,000. Planning, tax and estate coordination are included. We receive no commissions of any kind.",
  },
  {
    q: "Where are my assets held?",
    a: "Your accounts remain in your name at Charles Schwab or Fidelity, independent custodians who send statements directly to you. We have trading authority only — we cannot withdraw funds to anyone but you.",
  },
  {
    q: "Do I have to move everything at once?",
    a: "No. Many clients begin with a plan and one or two accounts. We build a tax-aware transition schedule so you never sell a low-basis position just to move it.",
  },
  {
    q: "Do you work with clients outside Massachusetts?",
    a: "Yes. About 40% of our families live outside New England, most commonly in Florida, New York and California. We meet in person at least once a year and virtually in between.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-paper-2 py-[70px] min-[961px]:py-[110px]">
      <div className="wrap grid grid-cols-1 gap-10 min-[961px]:grid-cols-[1fr_1.4fr] min-[961px]:gap-20">
        <div>
          <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brass">
            Common questions
          </span>
          <h2 className="mt-3.5 text-[clamp(36px,3.6vw,50px)]">Before we meet.</h2>
          <p className="mt-[18px] text-muted">
            Still have questions? Call Elena Marsh, our Director of Client
            Relations, at (617) 394-2710.
          </p>
        </div>
        <div>
          {questions.map((item, index) => (
            <details
              key={item.q}
              className="border-b border-rule py-[22px] first:border-t"
              open={index === 0}
            >
              <summary className="faq-summary">{item.q}</summary>
              <p className="mt-3 max-w-[720px] text-ink-2">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
