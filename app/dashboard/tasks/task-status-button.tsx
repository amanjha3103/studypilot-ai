"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type TaskStatusButtonProps = {
  taskId: string;
  currentStatus: string;
};

export default function TaskStatusButton({
  taskId,
  currentStatus,
}: TaskStatusButtonProps) {
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);

  async function completeTask() {
    setIsUpdating(true);

    await fetch(`/api/tasks/${taskId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        status: "COMPLETED",
      }),
    });

    setIsUpdating(false);
    router.refresh();
  }

  if (currentStatus === "COMPLETED") {
    return (
      <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
        Completed
      </span>
    );
  }

  return (
    <button
      onClick={completeTask}
      disabled={isUpdating}
      className="rounded-lg border border-cyan-400 px-4 py-2 text-sm text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950 disabled:opacity-50"
    >
      {isUpdating ? "Updating..." : "Mark complete"}
    </button>
  );
}