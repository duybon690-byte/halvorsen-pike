const services = [
  {
    n: "01",
    title: "Investment Management",
    body: "Globally diversified, tax-aware portfolios with direct indexing, municipal ladders and access to vetted private-market funds.",
  },
  {
    n: "02",
    title: "Tax Strategy",
    body: "Multi-year projections, Roth conversion windows, loss harvesting and charitable timing modeled alongside your CPA.",
  },
  {
    n: "03",
    title: "Estate & Legacy Planning",
    body: "Flowcharts of your documents, SLAT and GRAT analysis, beneficiary audits and planning around the 2026 exemption changes.",
  },
  {
    n: "04",
    title: "Philanthropy",
    body: "Donor-advised funds, charitable remainder trusts and private foundation oversight, aligned with your family's giving goals.",
  },
  {
    n: "05",
    title: "Risk & Insurance Review",
    body: "Independent review of life, umbrella, long-term care and property coverage. We don't sell policies, so we can tell you what you don't need.",
  },
  {
    n: "06",
    title: "Family Office Services",
    body: "Bill pay, consolidated reporting across custodians, and a single point of contact for the details that consume your weekends.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-[70px] min-[961px]:py-[110px]">
      <div className="wrap">
        <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brass">
          Services
        </span>
        <h2 className="mt-3.5 max-w-[760px] text-[clamp(36px,3.6vw,50px)]">
          Everything coordinated. Nothing outsourced to chance.
        </h2>
        <div className="mt-[50px] grid grid-cols-1 border-t border-rule min-[961px]:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.n}
              className="grid grid-cols-[44px_1fr] border-b border-rule py-[30px] pr-10 min-[961px]:even:border-l min-[961px]:even:border-rule min-[961px]:even:pl-10"
            >
              <span className="font-serif text-[20px] text-brass">{service.n}</span>
              <div>
                <h3 className="mb-1.5 text-[25px]">{service.title}</h3>
                <p className="text-[15.5px] text-muted">{service.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
