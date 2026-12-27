"use client";

import React, { useState } from "react";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setFeedback("Please enter a valid business email address.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message ?? "You're on the early-access waitlist!");
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Unable to connect right now. Please try again shortly.");
    }
  }

  return (
    <div className="w-full max-w-[536px]">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="luxury-pill-shell flex items-center rounded-full p-[5px] pl-5 sm:pl-6 focus-within:border-[#2563EB]/55 focus-within:ring-4 focus-within:ring-[#2563EB]/10 transition-all duration-300"
      >
        <label htmlFor="waitlist-email" className="sr-only">
          Business email address
        </label>
        <input
          id="waitlist-email"
          data-cursor="hide"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") {
              setStatus("idle");
              setFeedback("");
            }
          }}
          placeholder="Business email"
          disabled={status === "submitting"}
          className="w-full min-w-0 bg-transparent text-[16px] text-[#0B1222] placeholder:text-[#64748B]/90 focus:outline-none disabled:opacity-60"
        />
        <button
          type="submit"
          data-cursor="magnet"
          disabled={status === "submitting"}
          className="notify-gradient-btn shrink-0 h-[48px] px-5 max-[311px]:px-3.5 sm:px-7 rounded-full text-[14.5px] font-semibold text-white tracking-[-0.01em] transition-[scale,opacity] duration-200 active:scale-[0.98] disabled:opacity-70 cursor-pointer"
        >
          <span className="relative z-10 inline-flex items-center gap-2">
            <span>{status === "submitting" ? "Joining..." : "Notify Me"}</span>
          </span>
        </button>
      </form>

      <div className="mt-3.5 pl-1.5 min-h-[20px]">
        {feedback ? (
          <p
            role={status === "error" ? "alert" : "status"}
            className={`text-[13px] font-medium ${
              status === "error" ? "text-red-600" : "text-emerald-700"
            }`}
          >
            {feedback}
          </p>
        ) : (
          <p className="text-[12.5px] font-medium text-[#64748B]/90 tracking-[0.005em]">
            *Don&apos;t worry, we will not spam you.
          </p>
        )}
      </div>
    </div>
  );
}
