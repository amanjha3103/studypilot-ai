"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/app/lib/auth-client";


export default function SignOutButton() {
  const router = useRouter();

  async function handleSignOut() {
    await authClient.signOut();
    router.push("/sign-in");
    router.refresh();
  }

  return (
    <button
      onClick={handleSignOut}
      className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 transition hover:border-red-300 hover:text-red-300"
    >
      Sign out
    </button>
  );
}