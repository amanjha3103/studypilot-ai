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
      </div>
    </section>
  );
}