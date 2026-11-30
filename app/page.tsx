"use client";

import { supabase } from "@/lib/supabase";

export default function Home() {
  async function test() {
    const { data, error } = await supabase
      .from("TBL_user")
      .select("*");

    console.log(data);
    console.log(error);
  }

  return (
    <main>
      <h1>KeyStore Supabase Test</h1>
      <button onClick={test}>Test Supabase</button>
    </main>
  );
}