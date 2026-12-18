import { Approach } from "@/components/Approach";
import { ContactForm } from "@/components/ContactForm";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Quote } from "@/components/Quote";
import { Services } from "@/components/Services";
import { SiteHeader } from "@/components/SiteHeader";
import { Team } from "@/components/Team";
import { TrustStrip } from "@/components/TrustStrip";
import { UtilBar } from "@/components/UtilBar";
import { WhoWeServe } from "@/components/WhoWeServe";
import { WhySection } from "@/components/WhySection";

export default function Home() {
  return (
    <>
      <UtilBar />
      <SiteHeader />
      <main id="main">
        <Hero />
        <TrustStrip />
        <WhySection />
        <WhoWeServe />
        <Approach />
        <Services />
        <Quote />
        <Team />
        <FAQ />
        <section
          id="contact"
          className="border-t border-rule bg-white py-[70px] min-[961px]:py-[110px]"
        >
          <div className="wrap grid grid-cols-1 gap-10 min-[961px]:grid-cols-[1fr_1.4fr] min-[961px]:gap-20">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brass">
                Begin the conversation
              </span>
              <h2 className="mt-3.5 text-[clamp(36px,3.6vw,50px)]">
                A confidential, no-obligation first meeting.
              </h2>
              <p className="mt-[18px] text-ink-2">
                Tell us a little about your situation. A partner — not a
                salesperson — will reach out within one business day.
              </p>
              <div className="mt-[34px] text-[15.5px] text-ink-2">
                <b className="block font-serif text-[22px] text-ink">
                  Back Bay Office
                </b>
                222 Berkeley Street, 14th Floor
                <br />
                Boston, MA 02116
                <br />
                <a href="tel:+16173942710" className="underline">
                  (617) 394-2710
                </a>
                <br />
                Monday–Friday, 8:30 a.m. – 5:30 p.m. ET
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
