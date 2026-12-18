"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

/** Client-side redirect for retired routes (the site is a static export). */
export default function Redirect({ to }: { to: string }) {
  const router = useRouter();
  useEffect(() => router.replace(to), [router, to]);

  return (
    <p className="p-8 text-ink-60">
      This page has moved to <Link href={to} className="font-semibold text-ink underline">{to}</Link>.
    </p>
  );
}
