import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
        <p>ঐক্য · একসঙ্গে ভালো কাজের জন্য</p>
        <div className="flex gap-4"><Link href="/privacy">গোপনীয়তা</Link><Link href="/terms">শর্তাবলি</Link></div>
      </div>
    </footer>
  );
}
