import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/content/projects";

const SLUGS = new Set(projects.map((p) => p.slug));

/**
 * With Cache Components an unknown /work/[slug] would stream the page shell before notFound()
 * runs and keep a 200 status. Rejecting unknown slugs here returns a real 404.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !SLUGS.has(slug)) {
    return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = { matcher: "/work/:slug" };
