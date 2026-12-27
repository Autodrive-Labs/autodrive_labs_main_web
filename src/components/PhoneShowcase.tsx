import React from "react";

const WAVEFORM_BARS = [
  14, 22, 18, 30, 42, 24, 52, 68, 38, 84, 60, 32, 46, 78, 92, 54, 34, 64, 88,
  48, 28, 72, 56, 36, 44, 62, 30, 20, 38, 26, 18, 14, 22, 16,
];

const PIPELINE_STEPS = [
  { label: "Call", path: "M6 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 12l5 2v3a3 3 0 0 1-3 3A14 14 0 0 1 3 6a3 3 0 0 1 3-3Z" },
  { label: "Qualify", path: "M4 5h16l-6 8v5l-4 2v-7L4 5Z" },
  { label: "Sync", path: "M4 11a8 8 0 0 1 14-4l2 2M20 4v5h-5M20 13a8 8 0 0 1-14 4l-2-2M4 20v-5h5" },
  { label: "Review", path: "m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8L12 3Z" },
];

function AgentPipeline() {
  return (
    <div
      className="absolute top-[140px] left-[150px] z-10 hidden h-[452px] w-12 -translate-x-1/2 flex-col items-center justify-between sm:flex"
      aria-hidden="true"
    >
      <div className="pipeline-rail" data-wake="0" />
      {PIPELINE_STEPS.map((step, idx) => (
        <div key={step.label} data-wake={idx} className="relative flex flex-col items-center gap-1">
          <span
            className="pipeline-node"
            style={{ animationDelay: `${idx * 1.2}s` }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={step.path} />
            </svg>
          </span>
          <span className="rounded bg-[#F9FBFE] px-1 text-[9.5px] font-semibold text-[#475569]">
            {step.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function PhoneShowcase() {
  return (
    <div className="relative flex items-center justify-center w-full py-6 lg:py-0 select-none">
      {/* Layered luxury ambient studio lighting behind device */}
      <div
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-[72%] w-[390px] h-[390px] rounded-full blur-[80px] opacity-80"
        style={{
          background:
            "radial-gradient(circle, rgba(253, 224, 171, 0.62) 0%, rgba(254, 243, 214, 0.25) 55%, transparent 78%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-2 left-1/2 -translate-x-[12%] w-[460px] h-[460px] rounded-full blur-[85px] opacity-90"
        style={{
          background:
            "radial-gradient(circle, rgba(186, 216, 255, 0.85) 0%, rgba(219, 234, 254, 0.35) 58%, transparent 80%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-[25%] w-[440px] h-[360px] rounded-full blur-[90px] opacity-75"
        style={{
          background:
            "radial-gradient(circle, rgba(214, 228, 255, 0.78) 0%, rgba(224, 231, 255, 0.24) 60%, transparent 82%)",
        }}
        aria-hidden="true"
      />

      {/* Responsive viewport-scaled device stage */}
      <div className="relative w-[320px] sm:w-[360px] mx-auto phone-stage-scale">
        <div className="phone-tilt">
          {/* Expanding signal rings behind the device */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <span className="signal-ring" />
            <span className="signal-ring [animation-delay:-2s]" />
            <span className="signal-ring [animation-delay:-4s]" />
          </div>

          {/* Hardware side buttons on brushed titanium chassis */}
          <div
            className="absolute -left-[3px] top-[128px] w-[3px] h-7 rounded-l-sm bg-gradient-to-b from-[#94A3B8] to-[#475569]"
            aria-hidden="true"
          />
          <div
            className="absolute -left-[3px] top-[172px] w-[3px] h-12 rounded-l-sm bg-gradient-to-b from-[#94A3B8] to-[#475569]"
            aria-hidden="true"
          />
          <div
            className="absolute -left-[3px] top-[232px] w-[3px] h-12 rounded-l-sm bg-gradient-to-b from-[#94A3B8] to-[#475569]"
            aria-hidden="true"
          />
          <div
            className="absolute -right-[3px] top-[186px] w-[3px] h-16 rounded-r-sm bg-gradient-to-b from-[#94A3B8] to-[#475569]"
            aria-hidden="true"
          />

          {/* Brushed Titanium Outer Frame */}
          <div className="phone-enter relative rounded-[44px] p-[9px] titanium-bezel">
            {/* Inner Chamfered Obsidian Glass Lip */}
            <div className="rounded-[36px] bg-[#0B1120] p-[2.5px] ring-1 ring-inset ring-white/20">
              {/* Inner OLED-Crisp Light Screen */}
              <div className="relative h-[628px] rounded-[33.5px] bg-gradient-to-b from-[#FFFFFF] via-[#F9FBFE] to-[#F1F5FA] overflow-hidden">
                {/* Top Status Bar & Dynamic Island */}
                <div className="relative flex items-center justify-between px-7 pt-3.5 pb-1 text-[11px] font-semibold text-[#0F172A]">
                  <span className="tabular-nums tracking-tight">9:41</span>
                  {/* Dynamic Island Pill */}
                  <div
                    className="h-[22px] w-[86px] rounded-full bg-[#090D16] shadow-[inset_0_0_2px_rgba(255,255,255,0.2)] flex items-center justify-end pr-2.5"
                    aria-hidden="true"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#172554] ring-1 ring-[#1E3A8A]/60" />
                  </div>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="inline-flex items-end gap-[1.5px] h-2.5">
                      <span className="w-[2px] h-1 rounded-full bg-[#0F172A]" />
                      <span className="w-[2px] h-1.5 rounded-full bg-[#0F172A]" />
                      <span className="w-[2px] h-2 rounded-full bg-[#0F172A]" />
                      <span className="w-[2px] h-2.5 rounded-full bg-[#0F172A]" />
                    </span>
                    <span className="w-4 h-2.5 rounded-[3px] border border-[#0F172A]/75 p-[1px] flex items-center">
                      <span className="w-full h-full rounded-[1px] bg-[#0F172A]" />
                    </span>
                  </div>
                </div>

                {/* Phone UI Header */}
                <div className="px-6 pt-3 pb-3.5 flex items-start justify-between border-b border-slate-200/70">
                  <div>
                    <div
                      className="text-[16px] font-bold text-[#0B1222] tracking-[-0.02em]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      AutoDrive Agent Engine
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-[#475569]">
                      <span className="relative flex h-2 w-2" data-wake="0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                      </span>
                      <span className="when-on">System Live • 99.9% Autonomy</span>
                      <span className="when-off">Paused • Manual mode</span>
                    </div>
                  </div>
                  <span className="rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[9.5px] font-semibold tracking-wider uppercase text-slate-500 shadow-2xs">
                    v2.4
                  </span>
                </div>

                {/* Subtle Home Indicator Bar */}
                <div
                  className="absolute bottom-2.5 left-1/2 -translate-x-1/2 h-1 w-28 rounded-full bg-slate-900/20"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {/* Automation pipeline running down the gap between the card columns */}
          <AgentPipeline />

          {/* LEFT COLUMN: decision, CRM and workflow cards (needs tablet width) */}
          <div className="absolute top-[124px] -left-[115px] xl:-left-[150px] z-20 hidden sm:flex w-[240px] flex-col gap-4">
            {/* FLOATING CARD 1: Top-Left Pill ("AI Agent Decision: Bounded") */}
            <div data-wake="1" style={{ "--enter-delay": "0.55s", "--depth": "26px" } as React.CSSProperties}
              className="showcase-card from-left w-fit self-end glass-floating-card rounded-xl px-3.5 py-2 flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-blue-50 to-blue-100/80 text-[#2563EB] ring-1 ring-blue-600/10">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                  <path d="M9 18h6" />
                  <path d="M10 22h4" />
                </svg>
              </span>
              <span className="text-[12.5px] font-semibold text-[#0F172A] tracking-[-0.01em] whitespace-nowrap">
                AI Agent Decision: Bounded
              </span>
            </div>

            {/* FLOATING CARD 3: Middle-Left ("CRM SYNC") */}
            <div data-wake="2" style={{ "--enter-delay": "0.7s", "--depth": "12px" } as React.CSSProperties}
              className="showcase-card from-left glass-floating-card rounded-2xl p-4">
              <div className="text-[9.5px] font-semibold uppercase tracking-[0.09em] text-[#64748B]">
                CRM SYNC
              </div>
              <div
                className="mt-0.5 text-[13.5px] font-bold text-[#0B1222] tracking-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                HubSpot &amp; Salesforce Synced
              </div>
              <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-semibold text-[#15803D] ring-1 ring-emerald-500/20">
                <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                <span>Connected</span>
              </div>

              {/* Smooth Area Sparkline */}
              <div className="my-2.5">
                <svg
                  viewBox="0 0 210 66"
                  className="w-full h-[54px] overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="crm-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity="0.26" />
                      <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 4 56 C 28 54, 42 40, 62 40 C 82 40, 96 52, 114 42 C 134 31, 146 16, 168 20 C 184 23, 194 12, 204 8 L 204 62 L 4 62 Z"
                    fill="url(#crm-area)"
                  />
                  <path
                    d="M 4 56 C 28 54, 42 40, 62 40 C 82 40, 96 52, 114 42 C 134 31, 146 16, 168 20 C 184 23, 194 12, 204 8"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2.4"
                    pathLength={1}
                    className="draw-line"
                    strokeLinecap="round"
                  />
                  <circle className="spark-ping" cx="204" cy="8" r="7" fill="#3B82F6" fillOpacity="0.3" />
                  <circle
                    cx="204"
                    cy="8"
                    r="3.8"
                    fill="#FFFFFF"
                    stroke="#2563EB"
                    strokeWidth="2.2"
                  />
                </svg>
              </div>

              <div className="pt-2 border-t border-slate-200/75">
                <div className="text-[11px] font-semibold text-[#0F172A]">
                  Activity
                </div>
                <div className="mt-1 space-y-0.5 text-[10.5px] leading-[1.45] text-[#475569]">
                  <div>Follow-up email queued</div>
                  <div>Deal updated to Qualified</div>
                </div>
              </div>
            </div>

            {/* FLOATING CARD 4: Bottom-Left ("Workflow executed in 1.2s") */}
            <div data-wake="2" style={{ "--enter-delay": "0.85s", "--depth": "18px" } as React.CSSProperties}
              className="showcase-card from-left glass-floating-card rounded-xl px-3.5 py-2.5 text-[11.5px] font-medium text-[#0F172A]">
              <div className="flex items-center gap-2.5 pb-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-50 text-[#2563EB] shrink-0">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="13" r="8" />
                    <path d="M12 9v4l2 2" />
                    <path d="M5 3 2 6" />
                    <path d="m22 6-3-3" />
                    <path d="M12 2v3" />
                  </svg>
                </span>
                <span>Workflow executed in 1.2s</span>
              </div>
              <div className="border-t border-slate-200/75 pt-2 flex items-center gap-2.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-50 text-[#2563EB] shrink-0">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="18" height="18" x="3" y="4" rx="2" />
                    <path d="M16 2v4" />
                    <path d="M8 2v4" />
                    <path d="M3 10h18" />
                  </svg>
                </span>
                <span>Task: Content Schedule published</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: call transcript and review cards */}
          <div className="absolute top-[124px] inset-x-[14px] sm:left-auto sm:-right-[115px] xl:-right-[150px] z-20 flex sm:w-[300px] flex-col gap-4">
            {/* FLOATING CARD 2: Top-Right ("AI CALLER LIVE TRANSCRIPT") */}
            <div data-wake="0" style={{ "--enter-delay": "0.35s", "--depth": "20px" } as React.CSSProperties}
              className="showcase-card from-right glass-floating-card rounded-2xl p-4.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[9.5px] font-semibold uppercase tracking-[0.09em] text-[#64748B]">
                  AI CALLER LIVE TRANSCRIPT
                </span>
                <span className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-[#2563EB]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] animate-pulse" />
                  LIVE
                </span>
              </div>
              <div className="mt-1 flex items-center justify-between gap-2">
                <h3
                  className="text-[13.5px] font-bold text-[#0B1222] tracking-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Inbound Call: Lead Qualification
                </h3>
                <span className="text-[12px] font-semibold text-[#475569] tabular-nums">
                  02:14
                </span>
              </div>

              {/* Audio Waveform */}
              <div
                className="my-3 flex items-center justify-center gap-[3.5px] h-9 px-1"
                aria-hidden="true"
              >
                {WAVEFORM_BARS.map((height, idx) => {
                  const isPeak = height >= 60;
                  const isMid = height >= 34 && height < 60;
                  return (
                    <span
                      key={idx}
                      className={`w-[2.5px] rounded-full animate-wave-bar ${
                        isPeak
                          ? "bg-gradient-to-b from-[#2563EB] to-[#1E40AF]"
                          : isMid
                            ? "bg-[#60A5FA]"
                            : "bg-[#CBD5E1]"
                      }`}
                      style={{
                        height: `${Math.max(18, height)}%`,
                        animationDelay: `${(idx % 7) * 0.18}s`,
                      }}
                    />
                  );
                })}
              </div>

              {/* Transcript Lines */}
              <div className="space-y-1.5 text-[10.5px] leading-[1.48] text-[#334155]">
                <p className="transcript-line truncate" style={{ "--line": 0 } as React.CSSProperties}>
                  <span className="font-semibold text-[#2563EB]">Agent:</span>{" "}
                  Welcome! Let me check availability.
                </p>
                <p className="transcript-line truncate" style={{ "--line": 1 } as React.CSSProperties}>
                  <span className="font-semibold text-[#D97706]">Prospect:</span>{" "}
                  Looking for a 3-bed under $850k
                </p>
                <p className="transcript-line truncate" style={{ "--line": 2 } as React.CSSProperties}>
                  <span className="font-semibold text-[#2563EB]">Agent:</span>{" "}
                  Appointment booked for tomorrow 2:00 PM
                </p>
              </div>

              {/* Card Footer Status */}
              <div className="mt-3 pt-2.5 border-t border-slate-200/75 flex items-center gap-2 text-[11px] font-semibold text-[#0F172A]">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_2px_6px_rgba(16,185,129,0.4)] shrink-0">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span>CRM Updated • Lead Qualified</span>
              </div>
            </div>

            {/* FLOATING CARD 5: Bottom-Right ("QR SCAN COUNT") */}
            <div data-wake="3" style={{ "--enter-delay": "0.5s", "--depth": "13px" } as React.CSSProperties}
              className="showcase-card from-right glass-floating-card rounded-2xl p-4.5">
              <div className="text-[9.5px] font-semibold uppercase tracking-[0.09em] text-[#64748B]">
                QR SCAN COUNT
              </div>
              <div
                className="mt-0.5 text-[14px] font-bold text-[#0B1222] tracking-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Google Review Automation
              </div>

              {/* QR Code + Metrics */}
              <div className="mt-3 flex items-center gap-3.5">
                {/* Framed QR Code */}
                <div className="relative p-2 bg-white rounded-xl border border-slate-200/90 shadow-xs shrink-0">
                  <span className="qr-scan-line" aria-hidden="true" />
                  {/* Blue scan corner brackets */}
                  <span className="absolute -top-0.5 -left-0.5 w-3 h-3 border-t-2 border-l-2 border-[#2563EB] rounded-tl-[3px]" />
                  <span className="absolute -top-0.5 -right-0.5 w-3 h-3 border-t-2 border-r-2 border-[#2563EB] rounded-tr-[3px]" />
                  <span className="absolute -bottom-0.5 -left-0.5 w-3 h-3 border-b-2 border-l-2 border-[#2563EB] rounded-bl-[3px]" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 border-b-2 border-r-2 border-[#2563EB] rounded-br-[3px]" />

                  <svg
                    width="54"
                    height="54"
                    viewBox="0 0 29 29"
                    fill="#0B1222"
                    aria-hidden="true"
                  >
                    <path d="M0 0h7v7H0V0zm1 1v5h5V1H1zm1 1h3v3H2V2z" />
                    <path d="M22 0h7v7h-7V0zm1 1v5h5V1h-5zm1 1h3v3h-3V2z" />
                    <path d="M0 22h7v7H0v-7zm1 1v5h5v-5H1zm1 1h3v3H2v-3z" />
                    <rect x="9" y="1" width="2" height="2" />
                    <rect x="13" y="1" width="2" height="4" />
                    <rect x="17" y="2" width="3" height="2" />
                    <rect x="9" y="5" width="3" height="2" />
                    <rect x="15" y="6" width="2" height="2" />
                    <rect x="19" y="6" width="1" height="3" />
                    <rect x="1" y="9" width="2" height="3" />
                    <rect x="5" y="9" width="3" height="2" />
                    <rect x="10" y="9" width="3" height="3" />
                    <rect x="15" y="10" width="2" height="2" />
                    <rect x="20" y="10" width="3" height="2" />
                    <rect x="25" y="9" width="3" height="2" />
                    <rect x="3" y="13" width="2" height="2" />
                    <rect x="7" y="13" width="2" height="3" />
                    <rect x="12" y="13" width="4" height="2" />
                    <rect x="18" y="13" width="2" height="3" />
                    <rect x="22" y="14" width="3" height="2" />
                    <rect x="27" y="13" width="2" height="4" />
                    <rect x="1" y="17" width="3" height="2" />
                    <rect x="6" y="17" width="2" height="2" />
                    <rect x="10" y="17" width="2" height="3" />
                    <rect x="14" y="17" width="3" height="2" />
                    <rect x="19" y="18" width="2" height="2" />
                    <rect x="23" y="18" width="2" height="3" />
                    <rect x="9" y="22" width="3" height="2" />
                    <rect x="14" y="21" width="2" height="3" />
                    <rect x="18" y="22" width="3" height="2" />
                    <rect x="23" y="23" width="2" height="2" />
                    <rect x="26" y="21" width="3" height="3" />
                    <rect x="11" y="26" width="2" height="3" />
                    <rect x="15" y="26" width="3" height="2" />
                    <rect x="20" y="26" width="2" height="3" />
                    <rect x="25" y="26" width="4" height="3" />
                  </svg>
                </div>

                <div className="min-w-0">
                  <div className="flex items-baseline gap-1.5">
                    <span
                      className="text-[22px] font-bold tracking-tight text-[#0B1222] leading-none tabular-nums"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      1,428
                    </span>
                    <span className="text-[11px] font-medium text-[#475569]">
                      Total Scans
                    </span>
                  </div>
                  <div className="mt-1 text-[11px] font-semibold text-[#16A34A]">
                    +142 Today
                  </div>
                  <div className="text-[11px] text-[#475569]">+24% increase</div>
                </div>
              </div>

              {/* Verified Reviews Progress + Mini Sparkline */}
              <div className="mt-3.5 flex items-end justify-between gap-3">
                <div className="flex-1">
                  <div className="text-[10.5px] font-medium text-[#334155] mb-1.5">
                    Verified Reviews Generated
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-200/90 overflow-hidden">
                    <div className="progress-fill h-full w-[72%] rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#60A5FA]" />
                  </div>
                </div>
                <svg
                  width="58"
                  height="22"
                  viewBox="0 0 58 22"
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="qr-mini" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 2 18 L 12 13 L 22 15 L 34 8 L 44 10 L 56 3 L 56 21 L 2 21 Z"
                    fill="url(#qr-mini)"
                  />
                  <path
                    d="M 2 18 L 12 13 L 22 15 L 34 8 L 44 10 L 56 3"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="1.9"
                    pathLength={1}
                    className="draw-line"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Bottom status */}
              <div className="mt-3 pt-2.5 border-t border-slate-200/75 flex items-center gap-2 text-[11px] font-semibold text-[#0F172A]">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_2px_6px_rgba(16,185,129,0.4)] shrink-0">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span>Review Page Redirect Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
