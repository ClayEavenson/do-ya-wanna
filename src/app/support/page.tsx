import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const supportEmail = "support@doyawanna.app";
const title = "Wanna? Support";
const description = "Get help with the Wanna? app, report a problem, or share feedback.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/support" },
  openGraph: { title, description, url: "/support" },
  twitter: { title, description },
};

export default function SupportPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-12 sm:px-10">
      <Link href="/" className="mb-8 inline-flex min-h-11 items-center gap-3 self-start font-bold">
        <Image src="/brand/icon.png" alt="" width={32} height={32} className="rounded-lg" />
        Do Ya Wanna?
      </Link>

      <section className="rounded-3xl border border-[#D9DDD5] bg-white p-6 sm:p-10">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-[#475056]">
          Need help with your account, an invitation, or an RSVP? Email us to report a problem or share feedback.
        </p>
        <a
          href={`mailto:${supportEmail}`}
          className="mt-6 inline-flex min-h-11 max-w-full items-center rounded-lg bg-[#B8FF3D] px-4 py-2 font-bold underline underline-offset-4"
        >
          {supportEmail}
        </a>
        <p className="mt-6 leading-relaxed text-[#475056]">
          If something went wrong, tell us what you were trying to do and what happened. Include your device model and any error message. Keep your password and verification codes private.
        </p>
      </section>
    </main>
  );
}
