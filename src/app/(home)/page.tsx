"use client";
import Link from "next/link";
import React from "react";

export default function Home() {
  return (
    <div className="p-6">
      <h2>Home</h2>

      <div className=" space-x-4">
        <Link href={"/sign-in"} prefetch>
          Sign In
        </Link>
        <Link href={"/sign-up"}>Sign Up</Link>
      </div>

      {/* admin */}
      <div className=" space-x-4">
        <Link href={"/dashboard"}>Dashboard</Link>
        <Link href={"/metrics"}>Metrics</Link>
      </div>
    </div>
  );
}
