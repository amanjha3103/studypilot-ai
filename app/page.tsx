
"use client";

import { useState } from "react";
import Link from "next/link";


export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="border-b border-slate-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-10 lg:px-16">
          <Link href="/" className="text-xl font-bold tracking-tight">
            StudyPilot <span className="text-cyan-300">AI</span>
          </Link>

          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a className="transition hover:text-cyan-300" href="#features">
              Features
            </a>

            <a className="transition hover:text-cyan-300" href="#how-it-works">
              How it works
            </a>

          <Link
            href="/sign-in"
            className="rounded-full border border-slate-700 px-4 py-2 transition hover:border-cyan-300 hover:text-cyan-300"
          >
            Sign in
          </Link>
          </div>

          <button
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
      {menuOpen && (
      <div className="border-b border-slate-800 bg-slate-900 px-6 py-4 md:hidden">
        <div className="flex flex-col gap-4 text-sm text-slate-300">
          <a href="#features" onClick={() => setMenuOpen(false)}>
            Features
          </a>

          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
            How it works
          </a>

          <Link href="/sign-in" onClick={() => setMenuOpen(false)}>
            Sign in
          </Link>
        </div>
      </div>
    )}
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-24 sm:px-10 lg:px-16">
        <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          AI-powered study planning
        </p>

        <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
          Plan smarter. Study consistently. Learn better.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          StudyPilot AI helps students organize their syllabus, create
          personalized study plans, track progress, and improve weak topics.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/sign-up"
            className="rounded-full bg-cyan-400 px-6 py-3 text-center font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Create your study plan
          </Link>
          <a
            href="#features"
            className="rounded-full border border-slate-700 px-6 py-3 text-center font-semibold text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300"
          >
            Explore features
          </a>
        </div>
      </section>
      <section id="features" className="bg-slate-900 px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Built for better study habits
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to study with direction.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
              <h3 className="text-xl font-semibold">Personalized planning</h3>
              <p className="mt-3 leading-7 text-slate-300">
                Build a realistic study plan around your subjects, deadlines, and
                available time.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
              <h3 className="text-xl font-semibold">Focus tracking</h3>
              <p className="mt-3 leading-7 text-slate-300">
                Record focused study sessions and understand how much time you
                actually spend learning.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
              <h3 className="text-xl font-semibold">Progress insights</h3>
              <p className="mt-3 leading-7 text-slate-300">
                Discover completed work, weak topics, and the next revision that
                deserves your attention.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section
        id="how-it-works"
        className="border-t border-slate-800 px-6 py-20 sm:px-10 lg:px-16"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Simple study workflow
          </p>

          <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Turn an overwhelming syllabus into your next clear step.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div>
              <p className="text-4xl font-bold text-cyan-300">01</p>
              <h3 className="mt-4 text-xl font-semibold">Plan</h3>
              <p className="mt-3 leading-7 text-slate-300">
                Add your subjects, topics, deadlines, and available study hours.
              </p>
            </div>

            <div>
              <p className="text-4xl font-bold text-cyan-300">02</p>
              <h3 className="mt-4 text-xl font-semibold">Study</h3>
              <p className="mt-3 leading-7 text-slate-300">
                Follow focused tasks and record the time you spend learning.
              </p>
            </div>

            <div>
              <p className="text-4xl font-bold text-cyan-300">03</p>
              <h3 className="mt-4 text-xl font-semibold">Improve</h3>
              <p className="mt-3 leading-7 text-slate-300">
                Use progress insights to revise weak topics and adapt your plan.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}