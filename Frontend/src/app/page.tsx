import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-[68vh] max-w-6xl flex-col justify-center px-6 py-20">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">একসঙ্গে ভালো কাজের জন্য</p>
      <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-6xl">
        আপনার সময় আর সদিচ্ছা বদলে দিতে পারে একটি কমিউনিটি।
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
        স্থানীয় স্বেচ্ছাসেবী উদ্যোগ খুঁজুন, নিজের উদ্যোগ তৈরি করুন, আর মানুষের পাশে দাঁড়াতে একসঙ্গে কাজ করুন।
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link className="rounded-md bg-emerald-700 px-5 py-3 font-medium text-white hover:bg-emerald-800" href="/events">ইভেন্ট দেখুন</Link>
        <Link className="rounded-md border border-zinc-300 px-5 py-3 font-medium text-zinc-800 hover:bg-zinc-50" href="/register">স্বেচ্ছাসেবী হিসেবে যোগ দিন</Link>
      </div>
    </main>
  );
}
