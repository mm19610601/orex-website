// O vigia do lançador — ORDEM A-01, 05-12-2026.
//
//   Até à A-01 este ficheiro era uma lápide: o /app tinha deixado de ser
//   aplicação, e a lápide limpava a cache e desinscrevia-se. A A-01 voltou a
//   fazer do /app o atalho, e sem um vigia com tratador de `fetch` o Android
//   não oferece a instalação. Os aparelhos que passaram pela lápide já não têm
//   vigia nenhum; este instala-se de novo, limpo.
//
//   REDE PRIMEIRO, como os das quatro páginas (emenda 7): o que muda no site
//   aparece na primeira abertura, e a cache só serve quando não há rede.
//
//   Diferença deliberada em relação aos das páginas: ao activar, apaga SÓ as
//   caches do próprio lançador. Os das páginas apagam todas as que não são as
//   suas — e com isso as umas das outras. Copiar isso aqui era o lançador a
//   apagar a cache das Fotografias de quem trabalha sem rede.
const PREFIXO = "orex-app-";
const VERSAO = PREFIXO + "v2";
const ESSENCIAL = ["./", "./index.html", "./manifest.json", "./comum.css",
                   "./orex.js?v=2", "./orex-desenho.webp",
                   "./orex-icone-192.png", "./orex-icone-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ESSENCIAL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXO) && k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(r => { if (r && r.ok) caches.open(VERSAO).then(c => c.put(e.request, r.clone())); return r; })
      .catch(() => caches.match(e.request).then(a => a || caches.match("./index.html")))
  );
});
