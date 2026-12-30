import { clientIp, isRateLimited } from "@/lib/rate-limit";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2).max(100),
  workplace: z.string().max(150).optional(),
  email: z.string().email().max(254),
  phone: z.string().max(20).optional(),
  source: z.string().min(1).max(50),
  helpWith: z.array(z.string().max(50)).min(1).max(10),
  notes: z.string().max(2000).optional(),
  hp_field: z.string().optional(),
});

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!,
);

export async function POST(req: NextRequest) {
  // 3 messages per visitor every 10 minutes.
  if (isRateLimited(`contact:${clientIp(req)}`, 3, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const { name, workplace, email, phone, source, helpWith, notes, hp_field } =
      parsed.data;

    // Pretend it worked so bots don't learn about the trap.
    if (hp_field) {
      return NextResponse.json({ success: true });
    }

    const { error } = await supabase.from("contact_submissions").insert({
      name,
      workplace: workplace || null,
      email,
      phone: phone || null,
      source,
      help_with: helpWith,
      notes: notes || null,
    });

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json({ error: "Failed to save submission" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
