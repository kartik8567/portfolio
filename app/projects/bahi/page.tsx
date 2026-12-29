import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Cover, Footer } from "@/components/Parts";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Bahi: billing, stock and khata for wholesalers",
  description:
    "How I built Bahi, an offline-first GST billing, stock and payments app for Indian wholesalers: local-first sync, tax maths checked to the paisa, English and Hindi, and a subscription backend.",
  alternates: { canonical: "/projects/bahi/" },
};

function H2({ children }: { children: ReactNode }) {
  return <h2 className="mt-14 text-lg font-medium">{children}</h2>;
}

function P({ children }: { children: ReactNode }) {
  return <p className="mt-4 leading-relaxed text-muted">{children}</p>;
}

function B({ children }: { children: ReactNode }) {
  return <span className="text-fg">{children}</span>;
}

const features: [string, string][] = [
  ["Bill", "Wholesale and counter bills on one keyboard-first screen: barcode search, the last rate charged to that customer, free-quantity schemes, CGST/SGST or IGST by place of supply, and an A4 GST invoice shared on WhatsApp."],
  ["Stock", "Every batch with its expiry and MRP. Billing picks the batch that expires first, warns before selling expired or missing stock, and a reorder screen works out what to buy from 45 days of sales."],
  ["Collect", "Who owes what and since when, oldest bill settled first, credit limits checked while billing, cheques waiting to clear, and one-tap WhatsApp reminders in English or Hindi."],
  ["GST", "Sales register, tax by rate, a GSTR-1 workbook for the accountant, and e-invoice and e-way bill files for the government portals. The returned IRN and QR code print on the bill."],
  ["Field sales", "Salesmen get their day's route on the phone, take orders shop by shop, and the office turns an order into an invoice in one click."],
  ["Staff", "PIN logins with roles. Billing staff never see purchase rates or margins, discounts are capped, and every edit or cancellation lands in an audit log that can't be changed later."],
];

export default function CaseStudy() {
  return (
    <main className="mx-auto max-w-[680px] px-6 pb-16 pt-12 sm:pt-16">
      <p className="text-sm">
        <Link href="/" className="link">
          Kartik Kuhar
        </Link>
      </p>

      <Cover image={projects.find((p) => p.slug === "bahi")!.image} />

      <header className="mt-10">
        <h1 className="text-[1.7rem] font-semibold tracking-tight">Bahi</h1>
        <p className="mt-1 text-muted">Billing, stock and khata for wholesalers</p>
        <p className="mt-6 text-[1.075rem] leading-relaxed">
          Most small wholesalers and distributors in India run the whole business from one Excel file: wholesale and
          counter bills, stock, who owes money, cheques and GST. It works until the stock stops matching, a late
          payment slips by, or month-end GST takes a weekend. I built Bahi to replace that file with one app a shop
          owner and their staff can run all day, on a counter PC or a phone, with or without internet.
        </p>
        <p className="mt-4 font-mono text-xs leading-5 text-faint">
          React, TypeScript, IndexedDB (Dexie), installable PWA, Node.js sync server on SQLite, Vitest. December 2026.
        </p>
        <p className="mt-4 text-sm">
          <a className="link" href="https://github.com/kartik8567/bahi" target="_blank" rel="noopener noreferrer">
            Code on GitHub
          </a>
        </p>
      </header>

      <figure className="mt-10 overflow-hidden rounded-lg border border-line bg-soft">
        <Image
          src="/images/bahi-home.png"
          alt="Bahi home screen: money to collect, cheques to deposit, expiring batches, sales this month and a 7-day chart"
          width={1440}
          height={900}
          sizes="(min-width: 728px) 680px, 100vw"
          className="h-auto w-full"
          priority
        />
      </figure>
      <p className="mt-3 text-sm text-faint">
        The home screen with the built-in sample shop: what to collect, what is expiring, and how sales are going.
      </p>

      <H2>What it does</H2>
      <ul className="mt-5 space-y-4">
        {features.map(([k, v]) => (
          <li key={k} className="grid gap-x-6 sm:grid-cols-[96px_1fr]">
            <span className="font-medium">{k}</span>
            <span className="leading-relaxed text-muted">{v}</span>
          </li>
        ))}
      </ul>
      <P>
        Setup asks what the shop sells: pharma, grocery and FMCG, cold drinks, clothes, hardware, mobiles or other. Each
        choice turns on the right fields and can fill the catalogue with typical items. Existing Excel sheets import
        as they are, title rows and total lines included.
      </P>

      <div className="mt-10 grid grid-cols-2 gap-4">
        <figure className="overflow-hidden rounded-lg border border-line bg-soft">
          <Image
            src="/images/bahi-phone-home-hi.png"
            alt="Bahi on a phone in Hindi: home screen with dues, cheques and expiring stock"
            width={780}
            height={1688}
            sizes="(min-width: 728px) 330px, 50vw"
            className="h-auto w-full"
          />
        </figure>
        <figure className="overflow-hidden rounded-lg border border-line bg-soft">
          <Image
            src="/images/bahi-phone-collect-hi.png"
            alt="Bahi on a phone in Hindi: the collect money screen with overdue customers and reminder buttons"
            width={780}
            height={1688}
            sizes="(min-width: 728px) 330px, 50vw"
            className="h-auto w-full"
          />
        </figure>
      </div>
      <p className="mt-3 text-sm text-faint">
        The same app on a phone, switched to Hindi. About 900 interface strings are translated; printed bills stay in
        English.
      </p>

      <H2>Decisions that mattered</H2>
      <P>
        <B>Offline first, not offline as a fallback.</B> Every write goes to IndexedDB on the device, so billing never
        waits for the network. A service worker keeps the app itself on the device, and it asks the browser for
        persistent storage. Sync happens in the background when there is a connection.
      </P>
      <P>
        <B>Facts, not counters.</B> Stock and balances are never stored as numbers someone can overwrite. They are
        worked out from append-only records: each bill, purchase and payment. Two counters billing offline at the same
        time just add their own records, so merging them is a union and no sale is ever lost. Only edits to the same
        record, such as a customer&apos;s phone number, need a rule, and the newest edit wins.
      </P>
      <P>
        <B>Bill numbers that stay legal offline.</B> GST needs unique invoice numbers in sequence, and two offline
        devices can&apos;t ask each other for the next one. Each device gets its own series letter, so numbers look like
        INV-A/2627/0001: unique, within the 16-character limit, and restarting every financial year.
      </P>
      <P>
        <B>A server with zero dependencies.</B> The sync server is one Node file on the built-in SQLite module, with no
        npm packages. It is multi-tenant, stores only a hash of each shop&apos;s key, and its two tables map straight onto
        PostgreSQL when one file is no longer enough.
      </P>
      <P>
        <B>Built to be sold.</B> New shops get a trial, plans have staff limits, and an admin console records payments
        and extends subscriptions. Razorpay webhooks are signature-checked and counted once. When a plan lapses the
        shop can still see and export everything; it just can&apos;t add new bills until it renews.
      </P>

      <figure className="mt-10 overflow-hidden rounded-lg border border-line bg-soft">
        <Image
          src="/images/bahi-gst.png"
          alt="Reports screen: sales including GST, B2B and B2C taxable value, net GST payable, tax by rate and the sales register"
          width={1440}
          height={900}
          sizes="(min-width: 728px) 680px, 100vw"
          className="h-auto w-full"
        />
      </figure>
      <p className="mt-3 text-sm text-faint">Sales and GST for the month, with the GSTR-1 workbook one click away.</p>

      <H2>Bugs the tests caught</H2>
      <P>
        <B>One paisa off.</B> Splitting GST into CGST and SGST rounded differently on the bill and in the HSN summary,
        so a few bills disagreed with themselves by a paisa. Small, but GST figures have to match exactly. One shared split
        function fixed it, and a test now builds 5,000 random bills and checks that the bill, the HSN table and the
        e-invoice file agree to the paisa.
      </P>
      <P>
        <B>221 seconds to half a second.</B> A stress test with 1,500 items and about 4,000 bills found a screen that
        read records one at a time with a cursor. On a big shop it took 221 seconds. Reading them in one batch brought
        it to 0.5 seconds.
      </P>
      <P>
        <B>One bad record stopping a whole shop.</B> The sync server rejected a whole batch if a single change in it was
        malformed, so one bad record could stop a shop from syncing forever. It now skips the bad change and accepts the
        rest.
      </P>

      <H2>Testing</H2>
      <P>
        113 automated tests and checks: 45 unit tests for bill maths, GSTIN check digits, expiry, validation,
        e-invoice files, messy Excel imports and the 4,000-bill stress test; 43 checks for subscriptions, payments and
        keeping shops&apos; data apart; and 25 checks against the running sync server for access, conflicts, the audit log
        and bad input.
      </P>

      <H2>What&apos;s next</H2>
      <P>
        E-invoices and e-way bills are made as upload files today; calling the government APIs directly needs a GSP
        licence, so that connector is next. After that come per-user server tokens, so the server itself enforces staff
        roles instead of only the device, and a Tally export for accountants.
      </P>

      <Footer />
    </main>
  );
}
