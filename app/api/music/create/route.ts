import { NextRequest, NextResponse } from "next/server";

/**
 * Handles POST requests for /api/music/create to generate music.
 *
 * It expects a JSON body with a `song_description` property. It simulates
 * a music generation process with a delay and returns a JSON response
 * containing two versions of the generated audio.
 *
 * @param request - Next.js NextRequest containing the incoming request.
 * @returns NextResponse with a JSON body containing the generated music data or an error message.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { song_description: songDescription, user_id: userId } = body;

    if (!songDescription) {
      return NextResponse.json({ error: "song_description is required" }, { status: 400 });
    }

    // Simulate a delay for music generation (e.g., 3 seconds)
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Simulate the response with two versions of the generated audio
    const responseData = {
      id: crypto.randomUUID(),
      prompt: songDescription,
      name: `${songDescription.substring(0, 20)}`,
      status: 'completed',
      progress: 100,
      user_id: userId,
      audio_files: [
        {
          id: crypto.randomUUID(),
          name: `${songDescription.substring(0, 20)}`,
          prompt: songDescription,
          version: 'v1',
          photo_url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?&auto=format&fit=crop&w=400&q=80",
          audio_url: "https://example.com/audio/generated_song_v1.mp3",
        },
        {
          id: crypto.randomUUID(),
          name: `${songDescription.substring(0, 20)}`,
          prompt: songDescription,
          version: 'v2',
          photo_url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?&auto=format&fit=crop&w=400&q=80",
          audio_url: "https://example.com/audio/generated_song_v2.mp3",
        }
      ]
    };

    return NextResponse.json(responseData);
  } catch (error) {
    return NextResponse.json({ error: `Invalid request body: ${error}` }, { status: 400 });
  }
}
