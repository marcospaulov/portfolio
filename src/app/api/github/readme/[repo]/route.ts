import { getRepoReadme } from "@lib/github";
import { NextResponse } from "next/server";

const CACHE_HEADER = "public, s-maxage=3600, stale-while-revalidate=86400";

export async function GET(
  request: Request,
  context: { params: Promise<{ repo: string }> },
) {
  const { repo } = await context.params;
  const { searchParams } = new URL(request.url);
  const branch = searchParams.get("branch") ?? "main";

  const result = await getRepoReadme(repo, branch);

  if (result.status === "invalid") {
    return NextResponse.json(result, { status: 400 });
  }

  if (result.status === "not_found") {
    return NextResponse.json(result, {
      status: 404,
      headers: { "Cache-Control": CACHE_HEADER },
    });
  }

  if (result.status === "error") {
    return NextResponse.json(result, { status: 502 });
  }

  return NextResponse.json(result, {
    status: 200,
    headers: { "Cache-Control": CACHE_HEADER },
  });
}
