// Cloudflare Worker — bezpieczny szkielet API. Nie wdrażaj przed ustawieniem sekretów i bucketu.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
      "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type,Authorization",
      "Vary": "Origin"
    };
    if (request.method === "OPTIONS") return new Response(null,{headers:cors});
    if (url.pathname === "/api/health") return Response.json({ok:true,service:"SkyMemories API"},{headers:cors});
    if (url.pathname === "/api/videos" && request.method === "GET") {
      // TODO: odczyt metadanych z D1; zwracaj wyłącznie opublikowane nagrania.
      return Response.json([],{headers:cors});
    }
    // TODO: endpoints admin: sesja, tworzenie uploadu multipart R2, finalizacja, usuwanie.
    return Response.json({error:"Not found"},{status:404,headers:cors});
  }
};