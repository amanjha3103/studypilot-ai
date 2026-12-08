"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type TopicFormProps = {
  subjectId: string;
};

export default function TopicForm({ subjectId }: TopicFormProps) {
  const router = useRouter();

  const [name, setName] = useState("");
  const [difficulty, setDifficulty] = useState("3");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const response = await fetch("/api/topics", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        subjectId,
        name,
        difficulty: Number(difficulty),
      }),
    });

    setIsSubmitting(false);

    if (!response.ok) {
      setErrorMessage("Unable to create topic.");
      return;
    }

    setName("");
    setDifficulty("3");
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6"
    >
      <h2 className="text-xl font-semibold">Add a topic</h2>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <input
          required
          placeholder="Topic name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-300"
        />

        <select
          value={difficulty}
          onChange={(event) => setDifficulty(event.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-300 outline-none focus:border-cyan-300"
        >
          <option value="1">Easy</option>
          <option value="3">Medium</option>
          <option value="5">Difficult</option>
        </select>
      </div>

      {errorMessage && (
        <p className="mt-4 text-sm text-red-300">{errorMessage}</p>
      )}

      <button
        disabled={isSubmitting}
        className="mt-6 rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60"
      >
        {isSubmitting ? "Adding..." : "Add topic"}
      </button>
    </form>
  );
}