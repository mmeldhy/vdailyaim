import { cookies, headers } from "next/headers"
import { createServerClient } from "@supabase/ssr"

export async function getSupabaseServer() {
  // Important: new instance per request using cookies store
  const cookieStore = await cookies()
  const headerList = await headers()

  // Provide supabase url and key from server env vars
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      get: (name: string) => cookieStore.get(name)?.value,
      set: (name: string, value: string, options: any) => {
        try {
          cookieStore.set({ name, value, ...options })
        } catch {
          // no-op in route handlers where setting may be restricted
        }
      },
      remove: (name: string, options: any) => {
        try {
          cookieStore.set({ name, value: "", ...options })
        } catch {
          // no-op
        }
      },
    },
    headers: {
      // Forward headers for SSR to help with auth cookie domain issues if needed
      "x-forwarded-host": headerList.get("x-forwarded-host") ?? "",
      "x-forwarded-proto": headerList.get("x-forwarded-proto") ?? "",
    },
  })
}
