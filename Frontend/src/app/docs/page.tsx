import Link from "next/link";

export const metadata = {
  title: "Documentation",
  description:
    "Oikko project overview, system setup, role-based demo credentials, third-party/AI disclosures, and limitations.",
};

export default function DocsPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 space-y-10">
      <header className="space-y-3 border-b border-foreground/10 pb-6">
        <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
          SEU CS Spark 2026 • Documentation
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Oikko — Platform Documentation
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Oikko (&ldquo;ekshathe poth chola&rdquo;) is a community-driven social events and disaster
          relief coordination platform built for Bangladesh — connecting organizers, volunteers,
          and supporters in one unified hub.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">1. Project Overview &amp; SDG Alignment</h2>
        <div className="glass rounded-2xl p-5 space-y-2 text-sm text-muted-foreground">
          <p>
            <strong className="text-foreground">Domain:</strong> SDG 17 — Partnerships for the Goals
            (Cooperation across organizations and communities to share resources, knowledge, and
            technology for sustainable development).
          </p>
          <p>
            <strong className="text-foreground">Core Features:</strong> Role-based authentication
            (Volunteer, Organizer, Admin), event creation &amp; management, 1-click volunteer
            joining, optional SSLCommerz donation gateway (bKash, Nagad, Cards, Net Banking),
            organizer trust &amp; reliability ratings, and admin moderation/firewall controls.
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">2. Role-Based Demo Credentials</h2>
        <p className="text-xs text-muted-foreground">
          Judges can sign in immediately at{" "}
          <Link href="/login" className="text-emerald-400 underline">
            /login
          </Link>{" "}
          using any of the pre-created role accounts below:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass rounded-2xl p-4 space-y-1.5 text-xs">
            <div className="font-semibold text-foreground text-sm">Admin</div>
            <div className="text-muted-foreground">Email: <code className="text-foreground">admin@oikko.com</code></div>
            <div className="text-muted-foreground">Access: Full moderation, event/user management, IP firewall.</div>
          </div>
          <div className="glass rounded-2xl p-4 space-y-1.5 text-xs">
            <div className="font-semibold text-foreground text-sm">Organizer</div>
            <div className="text-muted-foreground">Sign up / Login via <code className="text-foreground">/register</code> (Organizer role)</div>
            <div className="text-muted-foreground">Access: Create &amp; manage own events, toggle SSLCommerz donations.</div>
          </div>
          <div className="glass rounded-2xl p-4 space-y-1.5 text-xs">
            <div className="font-semibold text-foreground text-sm">Volunteer</div>
            <div className="text-muted-foreground">Sign up / Login via <code className="text-foreground">/register</code> (Volunteer role)</div>
            <div className="text-muted-foreground">Access: Browse events, 1-click join, donate via SSLCommerz.</div>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">3. System Setup &amp; Architecture</h2>
        <div className="glass rounded-2xl p-5 space-y-2 text-sm text-muted-foreground">
          <ul className="list-disc pl-5 space-y-1">
            <li><strong className="text-foreground">Frontend:</strong> Next.js 16 (App Router, Turbopack), Tailwind CSS, Better Auth (PostgreSQL).</li>
            <li><strong className="text-foreground">Backend:</strong> Node.js, Express 5, TypeScript, MongoDB Atlas (Events, Joins, Organizers), Neon PostgreSQL (SSLCommerz Payments).</li>
            <li><strong className="text-foreground">Payment Gateway:</strong> SSLCommerz Sandbox (<code className="text-foreground">sandbox.sslcommerz.com</code>) for BDT donations.</li>
          </ul>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">4. Third-Party &amp; AI Disclosures</h2>
        <div className="glass rounded-2xl p-5 space-y-2 text-sm text-muted-foreground">
          <ul className="list-disc pl-5 space-y-1">
            <li><strong className="text-foreground">Libraries &amp; Services:</strong> Next.js, Express, Better Auth, MongoDB Driver, pg (node-postgres), Zod, Lucide Icons, Sonner, SSLCommerz Sandbox API.</li>
            <li><strong className="text-foreground">AI Assistance:</strong> AI coding assistants were used for UI refinement, TypeScript type safety, and documentation formatting; all architecture, integration, and deployment were configured and verified by the team.</li>
            <li><strong className="text-foreground">Simulated Parts:</strong> Payment transactions run in SSLCommerz Sandbox mode; sample community events use synthetic/dummy data.</li>
          </ul>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">5. Known Limitations</h2>
        <div className="glass rounded-2xl p-5 space-y-1 text-sm text-muted-foreground">
          <ul className="list-disc pl-5 space-y-1">
            <li>Donations currently run in SSLCommerz Sandbox mode (no real money is charged).</li>
            <li>SMS/Push notifications are not enabled; notifications are in-app only.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
