/* =========================================================================
   SERVER/CLOUDFLARE-WORKER.JS — KOSTENLOSER PROFIL-SYNC-SERVER (CLOUDFLARE KV)
   Deployment: Cloudflare Dashboard -> Workers -> KV Namespace "PROFILES_KV"
   binden -> diesen Code einfügen -> Worker-URL im Study Hub eintragen.
   ========================================================================= */

export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, PUT, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });

    const url = new URL(request.url);
    const match = url.pathname.match(/^\/profiles\/([a-zA-Z0-9_%-]+)\.json$/);
    if (!match) return new Response(JSON.stringify({ error: 'Not found' }), { status: 404, headers: cors });

    const key = 'profile:' + decodeURIComponent(match[1]).toLowerCase();

    if (request.method === 'GET') {
      const val = await env.PROFILES_KV.get(key);
      if (!val) return new Response('null', { status: 200, headers: cors });
      return new Response(val, { status: 200, headers: cors });
    }

    if (request.method === 'PUT') {
      const body = await request.text();
      if (body.length > 512000) {
        return new Response(JSON.stringify({ error: 'Payload too large' }), { status: 413, headers: cors });
      }
      await env.PROFILES_KV.put(key, body);
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers: cors });
    }

    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers: cors });
  },
};
