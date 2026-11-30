'use client'

import { supabase } from '@/lib/supabase'

export default function Home() {

  async function testDatabase(){
    const {data,error}=await supabase
      .from('TBL_user')
      .select('*')

    console.log(data)
    console.log(error)
  }

  return (
    <main>
      <h1>KeyStore App</h1>
      <button onClick={testDatabase}>
        Test Supabase
      </button>
    </main>
  )
}
