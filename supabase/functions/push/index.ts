import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

Deno.serve(async (req: Request) => {
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: cfg } = await sb.from("push_cfg").select("*").eq("id", 1).maybeSingle();
  if (!cfg || req.headers.get("x-push-secret") !== cfg.secret) return new Response("forbidden", { status: 403 });
  let b: { user?: string | null; title?: string; kind?: string } = {};
  try { b = await req.json(); } catch (_) { return new Response("bad", { status: 400 }); }
  webpush.setVapidDetails("mailto:noreply@onyaonni.app", cfg.vapid_pub, cfg.vapid_priv);
  let q = sb.from("push_subs").select("*");
  if (b.user) {
    q = q.eq("user_id", b.user);
  } else {
    const { data: st } = await sb.from("staff").select("user_id");
    q = q.in("user_id", (st || []).map((x: { user_id: string }) => x.user_id));
  }
  const { data: subs } = await q;
  const body = JSON.stringify({ title: "OnyaOnni", body: String(b.title || "").slice(0, 160), kind: b.kind || "oo" });
  let sent = 0;
  await Promise.all((subs || []).map(async (s: { id: number; endpoint: string; p256dh: string; auth: string }) => {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, body, { TTL: 3600, urgency: "high" });
      sent++;
    } catch (e) {
      const c = (e as { statusCode?: number }).statusCode;
      if (c === 404 || c === 410) await sb.from("push_subs").delete().eq("id", s.id);
    }
  }));
  return new Response(JSON.stringify({ sent }), { headers: { "Content-Type": "application/json" } });
});
