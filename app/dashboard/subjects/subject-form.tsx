"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function SubjectForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [examDate, setExamDate] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const response = await fetch("/api/subjects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        description: description || undefined,
        examDate: examDate
          ? new Date(examDate).toISOString()
          : undefined,
      }),
    });

    setIsSubmitting(false);

    if (!response.ok) {
      setErrorMessage("Unable to create subject.");
      return;
    }

    setName("");
    setDescription("");
    setExamDate("");
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6"
    >
      <h2 className="text-xl font-semibold">Add a subject</h2>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <input
          required
          placeholder="Subject name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-300"
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-300"
        />

        <input
          type="date"
          value={examDate}
          onChange={(event) => setExamDate(event.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-300 outline-none focus:border-cyan-300"
        />
      </div>

      {errorMessage && (
        <p className="mt-4 text-sm text-red-300">{errorMessage}</p>
      )}

      <button
        disabled={isSubmitting}
        className="mt-6 rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60"
      >
        {isSubmitting ? "Adding..." : "Add subject"}
      </button>
    </form>
  );
}