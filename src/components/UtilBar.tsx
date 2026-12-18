export function UtilBar() {
  return (
    <div id="top" className="bg-ink text-[#c9cfdc]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-paper focus:px-4 focus:py-2 focus:text-ink focus:no-underline"
      >
        Skip to content
      </a>
      <div className="wrap flex justify-between py-2 text-[13px]">
        <span className="hidden min-[601px]:inline">
          Fee-only · Fiduciary since 2004 · Back Bay, Boston
        </span>
        <a href="tel:+16173942710" className="text-white no-underline">
          (617) 394-2710
        </a>
      </div>
    </div>
  );
}
