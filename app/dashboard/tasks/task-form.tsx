"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type SubjectOption = {
  id: string;
  name: string;
};

type TaskFormProps = {
  subjects: SubjectOption[];
};

export default function TaskForm({ subjects }: TaskFormProps) {
  const router = useRouter();

  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? "");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [durationMinutes, setDurationMinutes] = useState("");
  const [priority, setPriority] = useState("3");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        subjectId,
        title,
        description: description || undefined,
        dueDate: dueDate
          ? new Date(dueDate).toISOString()
          : undefined,
        durationMinutes: durationMinutes
          ? Number(durationMinutes)
          : undefined,
        priority: Number(priority),
      }),
    });

    setIsSubmitting(false);

    if (!response.ok) {
      setErrorMessage("Unable to create task.");
      return;
    }

    setTitle("");
    setDescription("");
    setDueDate("");
    setDurationMinutes("");
    setPriority("3");
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6"
    >
      <h2 className="text-xl font-semibold">Add a task</h2>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <input
          required
          placeholder="Task title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-300"
        />

        <select
          required
          value={subjectId}
          onChange={(event) => setSubjectId(event.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-300 outline-none focus:border-cyan-300"
        >
          <option value="">Select subject</option>
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.name}
            </option>
          ))}
        </select>

        <input
          placeholder="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-300"
        />

        <input
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-300 outline-none focus:border-cyan-300"
        />

        <input
          type="number"
          min="1"
          max="1440"
          placeholder="Duration in minutes"
          value={durationMinutes}
          onChange={(event) => setDurationMinutes(event.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-300"
        />

        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-300 outline-none focus:border-cyan-300"
        >
          <option value="1">Priority 1 — Low</option>
          <option value="3">Priority 3 — Medium</option>
          <option value="5">Priority 5 — High</option>
        </select>
      </div>

      {errorMessage && (
        <p className="mt-4 text-sm text-red-300">{errorMessage}</p>
      )}

      <button
        disabled={isSubmitting || subjects.length === 0}
        className="mt-6 rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60"
      >
        {isSubmitting ? "Adding..." : "Add task"}
      </button>
    </form>
  );
}