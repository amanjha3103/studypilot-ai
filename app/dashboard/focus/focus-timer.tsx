"use client";

import { useEffect, useState } from "react";

type SubjectOption = {
  id: string;
  name: string;
};

type FocusTimerProps = {
  subjects: SubjectOption[];
};

export default function FocusTimer({ subjects }: FocusTimerProps) {
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? "");
  const [sessionId, setSessionId] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const interval = window.setInterval(() => {
      setSeconds((currentSeconds) => currentSeconds + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  async function startSession() {
    const response = await fetch("/api/sessions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ subjectId }),
    });

    const result = await response.json();

    if (!response.ok) {
      setMessage(result.error || "Unable to start session.");
      return;
    }

    setSessionId(result.studySession.id);
    setSeconds(0);
    setMessage("");
    setIsRunning(true);
  }

  async function completeSession() {
    if (!sessionId || seconds === 0) {
      return;
    }

    const response = await fetch("/api/sessions", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sessionId,
        durationSeconds: seconds,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      setMessage(result.error || "Unable to complete session.");
      return;
    }

    setIsRunning(false);
    setSessionId("");
    setSeconds(0);
    setMessage("Study session saved successfully.");
  }

  return (
    <section className="mt-10 max-w-xl rounded-2xl border border-slate-800 bg-slate-900 p-8">
      <select
        disabled={isRunning}
        value={subjectId}
        onChange={(event) => setSubjectId(event.target.value)}
        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-300"
      >
        <option value="">Select a subject</option>
        {subjects.map((subject) => (
          <option key={subject.id} value={subject.id}>
            {subject.name}
          </option>
        ))}
      </select>

      <p className="mt-10 text-center text-6xl font-bold text-cyan-300">
        {minutes.toString().padStart(2, "0")}:
        {remainingSeconds.toString().padStart(2, "0")}
      </p>

      <div className="mt-10 flex justify-center gap-4">
        <button
          disabled={!subjectId || isRunning}
          onClick={startSession}
          className="rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-slate-950 disabled:opacity-50"
        >
          Start
        </button>

        <button
          disabled={!isRunning}
          onClick={completeSession}
          className="rounded-lg border border-slate-700 px-5 py-3 text-slate-200 disabled:opacity-50"
        >
          Finish
        </button>
      </div>

      {message && <p className="mt-6 text-center text-slate-300">{message}</p>}
    </section>
  );
}