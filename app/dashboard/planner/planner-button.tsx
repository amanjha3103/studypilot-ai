"use client";

import { useState } from "react";

type Recommendation = {
  subjectId: string;
  topicId: string | null;
  title: string;
  durationMinutes: number;
  priority: number;
  reason: string;
};

export default function PlannerButton() {
  const [recommendations, setRecommendations] = useState<
    Recommendation[]
  >([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isAccepting, setIsAccepting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  async function generatePlan() {
    setErrorMessage("");
    setIsLoading(true);

    const response = await fetch("/api/ai/plan", {
      method: "POST",
    });

    const result = await response.json();

    setIsLoading(false);

    if (!response.ok) {
      setErrorMessage(result.error || "Unable to generate a plan.");
      return;
    }

    setRecommendations(result.recommendations);
  }

  async function acceptPlan() {
  setErrorMessage("");
  setSuccessMessage("");
  setIsAccepting(true);

  const response = await fetch("/api/ai/plan/accept", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      recommendations: recommendations.map((recommendation) => ({
        subjectId: recommendation.subjectId,
        topicId: recommendation.topicId,
        title: recommendation.title,
        durationMinutes: recommendation.durationMinutes,
        priority: recommendation.priority,
      })),
    }),
  });

  const result = await response.json();

  setIsAccepting(false);

  if (!response.ok) {
    setErrorMessage(result.error || "Unable to save the study plan.");
    return;
  }

  setSuccessMessage("Study plan saved as tasks.");
}

  return (
    <section className="mt-10 max-w-3xl">
      <button
        onClick={generatePlan}
        disabled={isLoading}
        className="rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-slate-950 disabled:opacity-60"
      >
        {isLoading ? "Generating..." : "Generate study plan"}
      </button>

      {errorMessage && (
        <p className="mt-5 rounded-lg bg-red-400/10 p-4 text-red-300">
          {errorMessage}
        </p>
      )}
      {successMessage && (
        <p className="mt-5 rounded-lg bg-emerald-400/10 p-4 text-emerald-300">
            {successMessage}
        </p>
      )}

      <div className="mt-8 space-y-4">
        {recommendations.map((recommendation, index) => (
          <article
            key={`${recommendation.subjectId}-${index}`}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
          >
            <h2 className="text-xl font-semibold">
              {recommendation.title}
            </h2>

            <p className="mt-3 text-slate-300">
              {recommendation.reason}
            </p>

            <p className="mt-4 text-sm text-cyan-300">
              {recommendation.durationMinutes} minutes · Priority{" "}
              {recommendation.priority}
            </p>
          </article>
        ))}
        {recommendations.length > 0 && (
        <button
            onClick={acceptPlan}
            disabled={isAccepting}
            className="mt-6 rounded-lg bg-emerald-400 px-5 py-3 font-semibold text-slate-950 disabled:opacity-60"
        >
            {isAccepting ? "Saving..." : "Accept study plan"}
        </button>
        )}
      </div>
    </section>
  );
}