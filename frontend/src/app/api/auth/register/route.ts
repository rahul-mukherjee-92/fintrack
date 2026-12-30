import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Perform registration logic here (e.g., save user to database)
    const backendResponse = await fetch(
      `${process.env.BACKEND_API_URL}/api/users`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        cache: "no-store",
      },
    );

    const result = await backendResponse.json();

    return NextResponse.json(result, { status: backendResponse.status });
  } catch (error) {
    console.error("Registration route error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to register user" },
      { status: 500 },
    );
  }
}
