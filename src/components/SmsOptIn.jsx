"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function SmsOptIn() {
  const [status, setStatus] = useState("idle");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch("/api/sms-optin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, smsConsent: data.smsConsent === "on" }),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="sms" className="bg-white py-10 text-slate-800 sm:py-16">
      <div className="mx-auto max-w-xl px-5">
        <h2 className="text-2xl font-extrabold text-slate-900 sm:text-[28px]">
          Get Text Updates About Your Appointment
        </h2>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Enter your details to receive appointment confirmations, reminders,
          and quote follow-ups by text message.
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="sms-name" className="block text-sm font-semibold">
              Full Name
            </label>
            <input
              id="sms-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-200"
            />
          </div>

          <div>
            <label htmlFor="sms-phone" className="block text-sm font-semibold">
              Mobile Phone Number
            </label>
            <input
              id="sms-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="(555) 555-5555"
              pattern="[\d\s()+.\-]{10,20}"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-200"
            />
          </div>

          <div className="flex items-start gap-3">
            <input
              id="sms-consent"
              name="smsConsent"
              type="checkbox"
              required
              className="mt-1 h-4 w-4 shrink-0 accent-red-600"
            />
            <label htmlFor="sms-consent" className="text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">
              By checking this box, I consent to receive SMS text messages from{" "}
              <strong>DetailRank Media</strong> on behalf of Royal Touch Auto
              Detailing at the phone number provided, about appointment
              confirmations, appointment reminders, quote follow-ups, and
              customer service updates. Message frequency varies. Message and
              data rates may apply. Reply <strong>STOP</strong> to opt out at
              any time. Reply <strong>HELP</strong> for help. Consent is not a
              condition of purchase. View our{" "}
              <Link href="/privacy-policy" className="text-red-600 underline">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="/terms-and-conditions" className="text-red-600 underline">
                Terms &amp; Conditions
              </Link>
              .
            </label>
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-full bg-red-600 px-6 py-3 text-sm font-semibold sm:text-base text-white transition hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300 disabled:opacity-60"
          >
            {status === "sending" ? "Submitting..." : "Sign Up for Text Updates"}
          </button>

          <p role="status" className="text-sm">
            {status === "done" && (
              <span className="text-green-700">
                Thanks! You are subscribed. Reply STOP to opt out, HELP for help.
              </span>
            )}
            {status === "error" && (
              <span className="text-red-700">
                Something went wrong. Please try again.
              </span>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
