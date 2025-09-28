"use client";
import Link from "next/link";
import React from "react";

export default function page() {
  return (
    <div className="p-6">
      <h2>Dashboard</h2>

      <Link className="mt-2" href={"/"}>
        back
      </Link>
    </div>
  );
}
