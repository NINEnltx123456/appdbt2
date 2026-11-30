"use client";

import { supabase } from "@/lib/supabase";

export default function Test() {
  async function test() {
    const { data, error } = await supabase
      .from("TBL_user")
      .select("*");

    console.log(data);
    console.log(error);
  }

  return (
    <button onClick={test}>
      Test Supabase
    </button>
  );
}