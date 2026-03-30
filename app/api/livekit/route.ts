import { NextRequest, NextResponse } from "next/server";

const serverUrl = process.env.NEXT_PUBLIC_LIVEKIT_URL || "wss://your-livekit-server.com";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { roomName, participantName, participantIdentity } = body;

    if (!roomName || !participantName || !participantIdentity) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // In production, generate the token using LiveKit server SDK
    // For now, return a placeholder response
    // The actual token generation should happen via Appwrite Functions or a backend service
    
    return NextResponse.json({
      token: "", // Token will be generated server-side in production
      serverUrl,
      roomName,
      participantName,
      message: "Token generation should be configured with LiveKit server SDK on backend",
    });
  } catch (error) {
    console.error("LiveKit token generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate token" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: "LiveKit token endpoint",
    serverUrl: serverUrl || "wss://your-livekit-server.com",
  });
}
