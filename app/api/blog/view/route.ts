import { clientIp, isRateLimited } from "@/lib/rate-limit";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const slug = body?.slug;
  if (!slug || typeof slug !== "string" || slug.length > 200) {
    return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
  }

  // Count one view per visitor per post every hour.
  if (isRateLimited(`view:${clientIp(req)}:${slug}`, 1, 60 * 60 * 1000)) {
    return NextResponse.json({ ok: true });
  }

  const supabase = createServerSupabaseClient();
  const { error } = await supabase.rpc("increment_blog_views", { post_slug: slug });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
