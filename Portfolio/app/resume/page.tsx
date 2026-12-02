"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ResumePage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/cv");
  }, [router]);

  return (
    <main className="min-h-screen px-4 py-16 text-center">
      <p>
        This page has moved.{" "}
        <Link href="/cv" className="text-accent-green underline">
          View the CV
        </Link>
      </p>
    </main>
  );
}
