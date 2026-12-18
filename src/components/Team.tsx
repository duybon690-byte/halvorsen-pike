import Image from "next/image";

const advisors = [
  {
    name: "Margaret Halvorsen, CFP®",
    alt: "Margaret Halvorsen",
    bio: "Founding Partner · 27 years in practice. Formerly a trust officer at a Boston private bank.",
    src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Thomas Pike, CFA",
    alt: "Thomas Pike",
    bio: "Founding Partner & Chief Investment Officer. Leads the five-person investment committee.",
    src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Priya Raman, CPA/PFS",
    alt: "Priya Raman",
    bio: "Director of Tax Planning. Previously a senior manager in a Big Four private client tax practice.",
    src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Daniel Okafor, J.D.",
    alt: "Daniel Okafor",
    bio: "Director of Estate Planning. Member of the Boston Estate Planning Council.",
    src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
  },
];

export function Team() {
  return (
    <section id="team" className="py-[70px] min-[961px]:py-[110px]">
      <div className="wrap">
        <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brass">
          Your advisory team
        </span>
        <h2 className="mt-3.5 text-[clamp(36px,3.6vw,50px)]">
          The people who answer when you call.
        </h2>
        <ul className="mt-[50px] grid grid-cols-1 gap-7 min-[601px]:grid-cols-2 min-[961px]:grid-cols-4">
          {advisors.map((advisor) => (
            <li key={advisor.name}>
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={advisor.src}
                  alt={advisor.alt}
                  fill
                  sizes="(max-width: 600px) calc(100vw - 64px), (max-width: 960px) 45vw, 280px"
                  className="object-cover grayscale-[0.25]"
                />
              </div>
              <h3 className="mt-4 text-[24px]">{advisor.name}</h3>
              <p className="text-[14px] text-muted">{advisor.bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
