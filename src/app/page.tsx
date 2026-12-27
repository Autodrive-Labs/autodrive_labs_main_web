import { AutopilotHeadline } from "@/components/AutopilotHeadline";
import { AutopilotStage } from "@/components/AutopilotStage";
import { BrandLogo } from "@/components/BrandLogo";
import { CursorEffects } from "@/components/CursorEffects";
import { PhoneShowcase } from "@/components/PhoneShowcase";
import { WaitlistForm } from "@/components/WaitlistForm";

const CAPABILITIES = [
  {
    label: "AI Social Media Automation",
    path: "M4 5h16v11h-8l-5 4v-4H4V5ZM8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01",
  },
  {
    label: "AI Caller & Sales",
    path: "M6 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 12l5 2v3a3 3 0 0 1-3 3A14 14 0 0 1 3 6a3 3 0 0 1 3-3Z",
  },
  {
    label: "Google Review Automation",
    path: "m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8L12 3Z",
  },
];

export default function HomePage() {
  return (
    <AutopilotStage className="relative min-h-dvh locked:h-dvh w-full bg-[#FAFBFD] text-[#0B1222] overflow-x-clip locked:overflow-hidden">
      {/* Ambient architectural lighting canvas */}
      <div
        className="pointer-events-none fixed inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 46% 60% at 0% 100%, rgba(37, 99, 235, 0.17) 0%, transparent 100%), radial-gradient(ellipse 34% 44% at 26% 40%, rgba(147, 197, 253, 0.2) 0%, transparent 100%)",
        }}
      />

      {/* Subtle architectural structural lines */}
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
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
          className="absolute inset-x-0 top-[calc(88px*var(--ui))] h-px"
          style={{
            background:
              "linear-gradient(to right, transparent 0%, #E2E8F0 8%, #E2E8F0 92%, transparent 100%)",
          }}
        />
        {/* Architectural intersection crosshair */}
        <div className="absolute left-1/2 top-[calc(88px*var(--ui))] -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 flex items-center justify-center">
          <span className="absolute h-2.5 w-px bg-[#CBD5E1]" />
          <span className="absolute w-2.5 h-px bg-[#CBD5E1]" />
        </div>
      </div>

      {/* Right half subtle architectural square grid background */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-1/2 right-architectural-grid opacity-90"
        aria-hidden="true"
      />

      <CursorEffects />

      {/* Main Split Container */}
      <main className="relative z-10 mx-auto flex min-h-dvh locked:h-dvh w-full max-w-[calc(1440px*var(--ui))] flex-col lg:flex-row">
        {/* LEFT COLUMN: Brand Header & Hero Copy + Waitlist Form */}
        <section className="flex w-full lg:w-1/2 flex-col justify-between px-6 sm:px-12 lg:px-16 xl:px-24 pt-[calc(24px*var(--ui))] pb-8 lg:pb-6">
          {/* Top Brand Lockup */}
          <header className="ui-scale origin-top-left w-full max-w-[540px] mx-auto lg:mx-0 pb-4 flex items-center justify-between">
            <BrandLogo />
          </header>

          {/* Center Hero Content */}
          <div className="ui-scale origin-left w-full max-w-[540px] mx-auto lg:mx-0 my-auto py-6 locked:py-0">
            <p className="text-[15px] font-semibold text-[#1D4ED8]">
              Coming soon
            </p>

            <AutopilotHeadline />

            <p className="mt-[clamp(12px,2.7dvh,26px)] text-[16px] sm:text-[17px] leading-[1.6] text-[#475569] max-w-[505px]">
              Building intelligent AI agents and autonomous workflows that
              eliminate repetitive manual operations and run your business
              operations with total autonomy.
            </p>

            <ul className="my-[clamp(16px,3.4dvh,32px)] grid max-w-[536px] grid-cols-3 divide-x max-[311px]:grid-cols-1 max-[311px]:gap-2.5 max-[311px]:divide-x-0 divide-[#D5DEEB] text-[13px] sm:text-[14px] font-semibold leading-[1.35] text-[#0B1222]">
              {CAPABILITIES.map(({ label, path }) => (
                <li key={label} className="px-3 first:pl-0 last:pr-0 sm:px-5 max-[311px]:flex max-[311px]:gap-2.5 max-[311px]:px-0">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mb-2 max-[311px]:mb-0 lg:[@media(max-height:700px)]:hidden"
                    aria-hidden="true"
                  >
                    <path d={path} />
                  </svg>
                  {label}
                </li>
              ))}
            </ul>

            {/* Email Waitlist Form */}
            <WaitlistForm />
          </div>

          {/* Bottom spacer to balance vertical centering cleanly */}
          <div className="hidden lg:block lg:[@media(max-height:700px)]:hidden h-6" aria-hidden="true" />
        </section>

        {/* RIGHT COLUMN: Titanium Phone Mockup & Floating Glass Cards */}
        <section
          aria-label="AutoDrive Agent Engine live preview"
          className="relative flex w-full lg:w-1/2 items-center justify-center px-4 sm:px-8 lg:px-10 py-6 lg:py-0"
        >
          <PhoneShowcase />
        </section>
      </main>
    </AutopilotStage>
  );
}
