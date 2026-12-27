export function BrandLogo() {
  return (
    <a
      href="#"
      className="inline-flex items-center gap-3.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 rounded-lg"
      aria-label="AutoDrive Labs Home"
    >
      {/* AD monogram */}
      <svg
        width="64"
        height="40"
        viewBox="263 842 396 248"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        {/* A: outer and inner strokes */}
        <path
          d="M263 1089 406 842l71 122-19 15-52-89-115 199Z"
          fill="#0A1A2F"
        />
        <path
          d="M306 1089 406 916l42 71-19 14-23-38-72 126Z"
          fill="#0066FF"
        />
        {/* D: outer and inner strokes */}
        <path
          d="M430 842H535.5a123.5 123.5 0 0 1 0 247H478l-31-54 20-15 25 45h43.5a99.5 99.5 0 0 0 0-199H443Z"
          fill="#0A1A2F"
        />
        <path
          d="M451 879h83.5a86.5 86.5 0 0 1 0 173H528l-15-25h21.5a62 62 0 0 0 0-124H464Z"
          fill="#0066FF"
        />
        <path d="m477 1012 19-15 32 55h-28Z" fill="#0A1A2F" />
        {/* Connector */}
        <g stroke="#98A5B9">
          <path d="m420 1032 89-68" strokeWidth="12" />
          <circle cx="406.5" cy="1043" r="17.25" strokeWidth="13" />
          <circle cx="522.5" cy="953" r="17.25" strokeWidth="13" />
        </g>
      </svg>

      {/* Wordmark */}
      <span className="flex flex-col">
        <span
          className="whitespace-nowrap text-[22px] max-[311px]:text-[18px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0A1A2F]"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          AutoDrive Labs
        </span>
        <span className="whitespace-nowrap text-[12.5px] max-[311px]:text-[10.5px] leading-[1.3] text-[#64748B]">
          Your Business, On Autopilot.
        </span>
      </span>
    </a>
  );
}
