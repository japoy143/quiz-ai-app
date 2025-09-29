"use client";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import React from "react";
import supabase from "../supabase-client";

export default function Home() {
  //get the notes from supabase
  const fetchNotes = async () => {
    const { data, error } = await supabase.from("notes").select("*");

    if (error) {
      console.log("error occurred", error);
    }

    console.log("fetching notes successfully", data);

    return data;
  };

  const {
    data: note,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["note"],
    queryFn: fetchNotes,
  });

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

      {/* notes */}
      <div>
        {note?.map((data, idx) => (
          <div key={idx}>{data.note}</div>
        ))}
      </div>
    </div>
  );
}
