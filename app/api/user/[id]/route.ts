import { NextRequest, NextResponse } from "next/server";

/**
 * Handles GET requests for /api/user/:id.
 *
 * Retrieves user information by ID and returns user details including
 * id, name, username, credit usage, and music generation history.
 *
 * Example:
 *   GET /api/user/123
 *   -> { id: "123", name: "John Doe", username: "@johndoe", remaining_credits: 400, total_credits: 500, music_generations: [] }
 *
 * @param request - Next.js NextRequest containing the incoming request.
 * @param params - Dynamic route parameters containing the user id.
 * @returns NextResponse with JSON body containing user data and status 200.
 */
export async function GET(request: NextRequest, { params }: { params: { id: string }}) {
  const { id } = await params;

  const responseData = {
    id: id,
    name: "Music GRP",
    username: "@music-grp",
    remaining_credits: 500,
    total_credits: 500,
    music_generations: []
  }
  return NextResponse.json(responseData, { status: 200 });
}
