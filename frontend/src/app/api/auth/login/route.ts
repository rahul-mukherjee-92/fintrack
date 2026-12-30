import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Call Express login API
    const backendResp = await fetch(
      `${process.env.BACKEND_API_URL}/api/auth/login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        cache: "no-store",
      },
    );

    const result = await backendResp.json();

    // Forward backend errors
    if (!backendResp.ok) {
      return NextResponse.json(result, {
        status: backendResp.status,
      });
    }

    // Create response
    const response = NextResponse.json({
      success: true,
      message: result.message,
      user: result.data.user,
    });

    // Store JWT in HttpOnly cookie
    response.cookies.set("fintrack_token", result.data.token, {
      httpOnly: true, // not accessible by browser JS
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch (error) {
    console.error("Login route error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to process login request",
      },
      { status: 500 },
    );
  }
}
