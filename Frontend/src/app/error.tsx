"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-start justify-center px-6 py-16">
      <h1 className="text-3xl font-semibold">কিছু একটা সমস্যা হয়েছে</h1>
      <p className="mt-3 text-zinc-600">আবার চেষ্টা করুন। সমস্যা থাকলে পরে ফিরে আসুন।</p>
      <button className="mt-6 rounded-md bg-emerald-700 px-4 py-2 text-white" onClick={reset}>আবার চেষ্টা করুন</button>
    </main>
  );
}
