import Image from "next/image";

export function Quote() {
  return (
    <aside aria-label="Client testimonial" className="bg-paper-2 py-[100px]">
      <figure className="wrap grid grid-cols-1 items-center gap-10 min-[961px]:grid-cols-[300px_1fr] min-[961px]:gap-[70px]">
        <div className="relative h-[360px] w-[300px] max-w-full">
          <Image
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=700&q=80"
            alt="Portrait of a client"
            fill
            sizes="300px"
            className="object-cover"
          />
        </div>
        <div>
          <blockquote className="font-serif text-[clamp(28px,2.8vw,38px)] leading-[1.25] font-medium italic">
            “After my husband passed, I had six advisors and no plan.
            Margaret&apos;s team sat with me at our kitchen table in Wellesley
            and turned a shoebox of statements into something I finally
            understood.”
          </blockquote>
          <figcaption className="mt-6">
            <cite className="block text-[15px] text-muted not-italic">
              <b className="text-ink">Client since 2017</b> · Wellesley,
              Massachusetts
              <br />
              Testimonial from a current client who was not compensated.
              Individual experience may not be representative of other clients.
            </cite>
          </figcaption>
        </div>
      </figure>
    </aside>
  );
}
