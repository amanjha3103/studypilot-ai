"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function OnboardingPage() {
  const router = useRouter();

  const [dailyStudyMinutes, setDailyStudyMinutes] = useState("60");
  const [preferredStudyStyle, setPreferredStudyStyle] = useState("Focused sessions");
  const [timezone, setTimezone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone,
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const response = await fetch("/api/onboarding", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        dailyStudyMinutes: Number(dailyStudyMinutes),
        preferredStudyStyle,
        timezone,
      }),
    });

    const result = await response.json();

    setIsSubmitting(false);

    if (!response.ok) {
      setErrorMessage(result.error || "Unable to save onboarding details.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12 text-white">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-8"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          StudyPilot AI
        </p>

        <h1 className="mt-4 text-3xl font-bold">
          Personalize your study experience
        </h1>

        <p className="mt-4 text-slate-300">
          Tell us how much time you can study so future plans are realistic.
        </p>

        <div className="mt-8 space-y-5">
          <label className="block">
            <span className="text-sm text-slate-300">
              Daily study minutes
            </span>

            <input
              required
              type="number"
              min="15"
              max="720"
              value={dailyStudyMinutes}
              onChange={(event) =>
                setDailyStudyMinutes(event.target.value)
              }
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-300"
            />
          </label>

          <label className="block">
            <span className="text-sm text-slate-300">
              Preferred study style
            </span>

            <select
              value={preferredStudyStyle}
              onChange={(event) =>
                setPreferredStudyStyle(event.target.value)
              }
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-300 outline-none focus:border-cyan-300"
            >
              <option>Focused sessions</option>
              <option>Short frequent sessions</option>
              <option>Long deep-work sessions</option>
            </select>
          </label>

          <label className="block">
            <span className="text-sm text-slate-300">Timezone</span>

            <input
              required
              value={timezone}
              onChange={(event) => setTimezone(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-300"
            />
          </label>
        </div>

        {errorMessage && (
          <p className="mt-5 rounded-lg bg-red-400/10 p-4 text-red-300">
            {errorMessage}
          </p>
        )}

        <button
          disabled={isSubmitting}
          className="mt-8 w-full rounded-lg bg-cyan-400 px-4 py-3 font-semibold text-slate-950 disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : "Save preferences"}
        </button>
      </form>
    </main>
  );
}