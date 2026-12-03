// Servidor da equipe (Cloudflare Worker) — guarda a chave da API da Anthropic
// para que qualquer pessoa use a página sem ter chave própria.
//
// Variáveis (Cloudflare → Worker → Settings → Variables and Secrets):
//   ANTHROPIC_API_KEY  (Secret)  chave da API da Anthropic — obrigatória
//   CODIGO_ACESSO      (Secret)  senha que a equipe digita na página — recomendada
//   MODELO             (Text)    opcional, padrão claude-sonnet-5-5
//   ORIGEM             (Text)    opcional, ex.: https://guigowjjj.github.io (padrão: qualquer origem)

const LIMITE_PROMPT = 120000; // caracteres por chamada (um lote de 80 itens usa ~20 mil)

export default {
  async fetch(req, env) {
    const cors = {
      "Access-Control-Allow-Origin": env.ORIGEM || "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "content-type",
      "Access-Control-Max-Age": "86400",
    };
    const responder = (obj, status = 200) =>
      new Response(JSON.stringify(obj), { status, headers: { ...cors, "content-type": "application/json; charset=utf-8" } });

    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (req.method === "GET") return responder({ ok: true, servico: "tratar-planilha", precisaCodigo: !!env.CODIGO_ACESSO });
    if (req.method !== "POST") return responder({ erro: "Método não permitido" }, 405);
    if (!env.ANTHROPIC_API_KEY) return responder({ erro: "Servidor sem ANTHROPIC_API_KEY configurada" }, 500);

    let corpo;
    try { corpo = await req.json(); } catch (e) { return responder({ erro: "JSON inválido" }, 400); }
    if (env.CODIGO_ACESSO && corpo.codigo !== env.CODIGO_ACESSO) return responder({ erro: "Código de acesso incorreto" }, 401);
    const prompt = typeof corpo.prompt === "string" ? corpo.prompt : "";
    if (!prompt) return responder({ erro: "Prompt vazio" }, 400);
    if (prompt.length > LIMITE_PROMPT) return responder({ erro: "Lote grande demais" }, 413);

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: env.MODELO || "claude-sonnet-5-5", max_tokens: 16000, temperature: 0,
        messages: [{ role: "user", content: prompt }] }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return responder({ erro: "API da Anthropic: " + ((j.error && j.error.message) || r.status) }, 502);
    const text = (j.content || []).filter(c => c.type === "text").map(c => c.text).join("");
    return responder({ text });
  },
};
