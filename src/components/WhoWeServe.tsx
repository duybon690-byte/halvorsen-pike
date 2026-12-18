import Image from "next/image";

const audiences = [
  {
    title: "Multigenerational families",
    body: "Trust structures, family governance and education for the next generation — so wealth arrives with context, not just a K-1.",
    alt: "Three generations of a family walking together outdoors",
    src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Founders & business owners",
    body: "Pre-liquidity planning, QSBS and installment-sale analysis, and a disciplined plan for the day after the wire hits.",
    alt: "Business owners reviewing documents at a conference table",
    src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Senior executives",
    body: "Concentrated stock, deferred compensation elections, 10b5-1 plans and the tax drag that quietly comes with a large paycheck.",
    alt: "Executive in a tailored suit",
    src: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
  },
];

export function WhoWeServe() {
  return (
    <section aria-label="Who we serve" className="bg-white py-[70px] min-[961px]:py-[110px]">
      <div className="wrap">
        <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brass">
          Who we serve
        </span>
        <div className="mt-[60px] grid grid-cols-1 border-t border-rule min-[601px]:grid-cols-2 min-[961px]:grid-cols-3">
          {audiences.map((audience) => (
            <article
              key={audience.title}
              className="border-rule py-[30px] min-[961px]:border-r min-[961px]:pt-[38px] min-[961px]:pr-[34px] min-[961px]:pb-[10px] min-[961px]:pl-0 min-[961px]:last:border-r-0 min-[961px]:[&:not(:first-child)]:pl-[34px]"
            >
              <div className="relative mb-[26px] h-[220px] w-full">
                <Image
                  src={audience.src}
                  alt={audience.alt}
                  fill
                  sizes="(max-width: 600px) calc(100vw - 64px), (max-width: 960px) 50vw, 360px"
                  className="object-cover saturate-[0.85]"
                />
              </div>
              <h3 className="mb-[10px] text-[28px]">{audience.title}</h3>
              <p className="text-[16px] text-muted">{audience.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
