import { BrandLogo } from "@/components/BrandLogo";
import { PhoneShowcase } from "@/components/PhoneShowcase";
import { WaitlistForm } from "@/components/WaitlistForm";

const CAPABILITIES = [
  "AI Social Media Automation",
  "AI Caller & Sales",
  "Google Review Automation",
];

export default function HomePage() {
  return (
    <div className="relative min-h-dvh lg:h-dvh w-full bg-[#FAFBFD] text-[#0B1222] overflow-x-clip lg:overflow-hidden">
      {/* Ambient architectural lighting canvas */}
      <div
        className="pointer-events-none fixed inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 14% 22%, rgba(255, 255, 255, 0.95) 0%, transparent 45%), radial-gradient(circle at 8% 85%, rgba(226, 232, 240, 0.35) 0%, transparent 42%)",
        }}
      />

      {/* Subtle architectural structural lines */}
      <div
        className="pointer-events-none fixed inset-0 hidden lg:block"
        aria-hidden="true"
      >
        {/* Center vertical hairline with soft edge fade */}
        <div
          className="absolute inset-y-0 left-1/2 w-px"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, #E2E8F0 12%, #E2E8F0 88%, transparent 100%)",
          }}
        />
        {/* Top horizontal header hairline */}
        <div
          className="absolute inset-x-0 top-[88px] h-px"
          style={{
            background:
              "linear-gradient(to right, transparent 0%, #E2E8F0 8%, #E2E8F0 92%, transparent 100%)",
          }}
        />
        {/* Architectural intersection crosshair */}
        <div className="absolute left-1/2 top-[88px] -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 flex items-center justify-center">
          <span className="absolute h-2.5 w-px bg-[#CBD5E1]" />
          <span className="absolute w-2.5 h-px bg-[#CBD5E1]" />
        </div>
      </div>

      {/* Right half subtle architectural square grid background */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-1/2 right-architectural-grid opacity-90"
        aria-hidden="true"
      />

      {/* Main Split Container */}
      <main className="relative z-10 mx-auto flex min-h-dvh lg:h-dvh w-full max-w-[1440px] flex-col lg:flex-row">
        {/* LEFT COLUMN: Brand Header & Hero Copy + Waitlist Form */}
        <section className="flex w-full lg:w-1/2 flex-col justify-between px-6 sm:px-12 lg:px-16 xl:px-24 pt-6 pb-8 lg:py-6">
          {/* Top Brand Lockup */}
          <header className="w-full max-w-[540px] mx-auto lg:mx-0 pb-4 flex items-center justify-between">
            <BrandLogo />
          </header>

          {/* Center Hero Content */}
          <div className="w-full max-w-[540px] mx-auto lg:mx-0 my-auto py-6 lg:py-0">
            {/* Editorial Eyebrow */}
            <div className="inline-flex items-center gap-3 mb-5">
              <span
                className="h-px w-6 bg-gradient-to-r from-[#2563EB] to-[#93C5FD]"
                aria-hidden="true"
              />
              <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#475569]">
                Coming Soon
              </span>
            </div>

            {/* Headline */}
            <h1
              className="text-[44px] sm:text-[54px] xl:text-[64px] font-extrabold tracking-[-0.036em] leading-[1.04] bg-gradient-to-b from-[#091022] via-[#0F1B38] to-[#1E293B] bg-clip-text text-transparent"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Your Business,
              <br />
              On Autopilot.
            </h1>

            {/* Subtitle Paragraph */}
            <p className="mt-6 text-[16px] sm:text-[17px] leading-[1.65] text-[#475569] max-w-[505px] font-normal">
              Building intelligent AI agents and autonomous workflows that
              eliminate repetitive manual operations and run your business
              operations with total autonomy.
            </p>

            {/* Luxury Micro-Badges Row */}
            <ul className="mt-7 mb-8 flex flex-wrap items-center gap-2.5 text-[12.5px] font-medium text-[#1E293B]">
              {CAPABILITIES.map((label) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/85 px-3.5 py-1.5 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-xs"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#2563EB] shadow-[0_0_8px_rgba(37,99,235,0.65)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </li>
              ))}
            </ul>

            {/* Email Waitlist Form */}
            <WaitlistForm />
          </div>

          {/* Bottom spacer to balance vertical centering cleanly */}
          <div className="hidden lg:block h-6" aria-hidden="true" />
        </section>

        {/* RIGHT COLUMN: Titanium Phone Mockup & Floating Glass Cards */}
        <section
          aria-label="AutoDrive Agent Engine live preview"
          className="relative flex w-full lg:w-1/2 lg:h-full items-center justify-center px-4 sm:px-8 lg:px-10 py-6 lg:py-0"
        >
          <PhoneShowcase />
        </section>
      </main>
    </div>
  );
}
