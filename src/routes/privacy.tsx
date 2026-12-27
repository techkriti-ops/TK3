import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { publicHtmlHeaders } from "@/lib/cache-headers";
import { DEFAULT_SITE_NAME } from "@/lib/date-utils";

export const Route = createFileRoute("/privacy")({
  headers: publicHtmlHeaders,
  head: () => ({
    meta: [
      { title: `Privacy Policy | ${DEFAULT_SITE_NAME}` },
      {
        name: "description",
        content:
          "Privacy Policy for Techकृति 3.0 at Kashi Institute of Technology, Varanasi — covering registrations, Razorpay payments, QR verification, and data protection.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pb-20 pt-32">
      <div className="glass rounded-3xl border border-primary/25 p-6 sm:p-10">
        <div className="flex items-center gap-2 text-primary">
          <ShieldCheck className="h-5 w-5" />
          <p className="section-eyebrow mb-0">Legal &amp; Data Protection</p>
        </div>
        <h1 className="font-display mt-2 text-3xl font-bold md:text-4xl">Privacy Policy</h1>
        <p className="mt-2 text-xs text-muted-foreground">
          Effective Date: December 2026 · Techकृति 3.0 — Kashi Institute of Technology, Varanasi
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="font-display text-lg font-bold text-foreground">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you register or sign in to the Techकृति 3.0 portal, we collect only the
              information necessary to manage your festival participation:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                <strong className="text-foreground">Identity &amp; Contact:</strong> Full name,
                email address, mobile number, and profile photo.
              </li>
              <li>
                <strong className="text-foreground">Academic Details:</strong> College/institute
                name, internal/external status, ERP/enrollment ID (where applicable), course,
                branch, year, and semester.
              </li>
              <li>
                <strong className="text-foreground">Event &amp; Team Records:</strong> Selected
                events, team names/codes, leader/member links, and digital Entry QR / Physical ID
                issuance logs.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-foreground">
              2. Payments &amp; Financial Security
            </h2>
            <p className="mt-2">
              All registration pass payments are processed securely via{" "}
              <strong className="text-foreground">Razorpay</strong>. Techकृति 3.0 never stores your
              card numbers, CVV, UPI PINs, or net-banking credentials. We retain only transaction
              IDs, order IDs, payment status, timestamps, and downloadable PDF receipt records for
              verification and audit compliance.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-foreground">
              3. Gate Verification, Attendance &amp; Voting Selfies
            </h2>
            <p className="mt-2">
              Entry QR scans and physical ID issuance timestamps are logged strictly for campus
              security and event check-in verification. Where live camera selfies are captured for
              coordinator attendance or eligible student voting verification, images are stored in
              restricted private storage accessible only to authorized administrators and are never
              used for facial recognition or public display.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-foreground">
              4. Access Control &amp; Data Sharing
            </h2>
            <p className="mt-2">
              We do not sell, rent, or trade participant data to third parties. Access inside the
              organising console is governed by strict Role-Based Access Control (RBAC): event
              coordinators and gate guards see only the minimal data required for their assigned
              event or gate, while financial and administrative edits are logged in an immutable
              audit trail.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-foreground">
              5. Data Retention &amp; Contact
            </h2>
            <p className="mt-2">
              Participant records are retained for festival operations, certificate verification,
              and institutional reporting. For profile corrections, data queries, or removal
              requests after the festival, please reach out via our{" "}
              <Link to="/contact" className="font-medium text-primary hover:underline">
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border/70 pt-6">
          <Link to="/" className="text-sm font-medium text-primary hover:underline">
            ← Back to Home
          </Link>
          <Link
            to="/terms"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            View Terms &amp; Rules
          </Link>
        </div>
      </div>
    </div>
  );
}
