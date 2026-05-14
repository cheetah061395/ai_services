import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const progressUrl = searchParams.get("progressUrl");

  if (!progressUrl) {
    return NextResponse.json({ error: "progressUrl is required." }, { status: 400 });
  }

  try {
    const token = process.env.PLATFORM_AUDIT_API_TOKEN;
    const response = await fetch(progressUrl, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      cache: "no-store"
    });
    const data = await response.json();

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to fetch audit progress." },
      { status: 500 }
    );
  }
}
