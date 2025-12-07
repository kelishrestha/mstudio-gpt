import { NextRequest, NextResponse } from "next/server";

/**
 * Handles GET requests for /api/music/info.
 *
 * Extracts the `name` query parameter from the request URL and returns
 * a JSON response with a sample message including that name.
 *
 * Example:
 *   GET /api/music/info?name=Adele
 *   -> { message: "Sample api route served with name: Adele!" }
 *
 * @param request - Next.js NextRequest containing the incoming request and URL.
 * @returns NextResponse with JSON body: { message: string }
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const name = searchParams.get('name');
  return NextResponse.json({ message: `Sample api route served with name: ${name}!` });
}
