const stats = [
  { value: "$4.1B", label: "Assets under management*" },
  { value: "412", label: "Client families across 23 states" },
  { value: "97%", label: "Client retention, 2016–2025" },
  { value: "2004", label: "Founded on Newbury Street" },
];

export function TrustStrip() {
  return (
    <section aria-label="Firm statistics" className="border-y border-rule bg-paper-2">
      <ul className="wrap grid grid-cols-2 min-[961px]:grid-cols-4">
        {stats.map((stat, index) => (
          <li
            key={stat.value}
            className={`py-[30px] ${
              index === 0
                ? "border-l-0 pr-6 pl-0"
                : "border-l border-rule px-6"
            } ${index === 2 ? "max-[960px]:border-l-0 max-[960px]:pl-0" : ""}`}
          >
            <b className="block font-serif text-[40px] leading-none font-semibold">
              {stat.value}
            </b>
            <span className="text-[14px] text-muted">{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
