import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function middleware(req: NextRequest) {
  // We pass through; Supabase SSR helpers manage cookies on requests
  return NextResponse.next()
}

// You can add matchers if you want to run on specific routes
