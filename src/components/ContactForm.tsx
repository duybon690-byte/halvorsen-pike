"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/Button";

const labelClass =
  "mb-1.5 block text-[13px] font-semibold uppercase tracking-[0.06em] text-muted";

const controlClass =
  "w-full border border-[#cfc6b6] bg-paper px-3.5 py-[13px] text-ink focus:outline-solid focus:outline-2 focus:outline-offset-[-1px] focus:outline-brass";

const ranges = [
  "$2M – $5M",
  "$5M – $10M",
  "$10M – $25M",
  "$25M – $50M",
  "$50M+",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const thanksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitted) {
      thanksRef.current?.focus();
    }
  }, [submitted]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        id="hpThanks"
        ref={thanksRef}
        tabIndex={-1}
        role="status"
        className="border-l-[3px] border-brass bg-paper p-[30px] focus:outline-solid focus:outline-2 focus:outline-offset-[3px] focus:outline-brass"
      >
        <h3 className="mb-2 text-[30px]">Thank you.</h3>
        <p>
          A partner will be in touch within one business day. If your matter is
          time-sensitive, call us directly at (617) 394-2710.
        </p>
      </div>
    );
  }

  return (
    <form
      id="hpForm"
      onSubmit={onSubmit}
      className="grid grid-cols-1 gap-[18px] min-[961px]:grid-cols-2"
    >
      <div>
        <label htmlFor="fn" className={labelClass}>
          First name
        </label>
        <input
          id="fn"
          name="firstName"
          autoComplete="given-name"
          required
          className={controlClass}
        />
      </div>
      <div>
        <label htmlFor="ln" className={labelClass}>
          Last name
        </label>
        <input
          id="ln"
          name="lastName"
          autoComplete="family-name"
          required
          className={controlClass}
        />
      </div>
      <div>
        <label htmlFor="em" className={labelClass}>
          Email
        </label>
        <input
          id="em"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={controlClass}
        />
      </div>
      <div>
        <label htmlFor="ph" className={labelClass}>
          Phone
        </label>
        <input
          id="ph"
          name="phone"
          type="tel"
          autoComplete="tel"
          className={controlClass}
        />
      </div>
      <div className="col-span-full">
        <label htmlFor="as" className={labelClass}>
          Investable assets
        </label>
        <select id="as" name="assets" required className={controlClass} defaultValue="">
          <option value="">Select a range</option>
          {ranges.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </div>
      <div className="col-span-full">
        <label htmlFor="msg" className={labelClass}>
          What prompted you to reach out?
        </label>
        <textarea id="msg" name="message" rows={4} className={controlClass} />
      </div>
      <div className="col-span-full">
        <Button type="submit">Request a Consultation</Button>
      </div>
      <p className="col-span-full text-[13px] text-muted">
        Your information is kept strictly confidential and is never sold or
        shared. See our Privacy Notice.
      </p>
    </form>
  );
}
