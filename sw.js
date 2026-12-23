const CACHE_NAME = 'metodo-gh-v783';
const ASSETS = [
  './',
  './index.html',
  './editor-data.js',
  './substitutos.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-192-maskable.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png',
  './assets/bg-gym.jpg',
  './assets/bg-particles.jpg',
  './assets/bg-texture.jpg',
  './assets/gh-hero.jpg',
  './assets/gh-login.jpg'
];

self.addEventListener('install', e => {
  // cache: 'reload' fura o cache HTTP do Pages (max-age=600) — sem isso o SW novo
  // instalava carregando o index VELHO e a "atualização" vinha com shell antigo.
  // v440: um asset secundario falhando (404/rede) NAO derruba a instalacao inteira; so o shell e obrigatorio.
  // v519 (23/09, tela branca da v517): o install baixa SÓ o shell (./ e ./index.html) e ativa em 1 a 2 s. Os outros
  // assets entram em segundo plano depois do activate (e pelo fetch handler). Antes o install precachava 15 arquivos
  // (MBs, 5 a 20 s no 4G): o aluno com a tela branca fechava o app antes de terminar e nunca recebia a correção.
  // v520: install VAZIO, ativa em menos de 1 s. O shell entra no cache pela primeira navegação (o fetch handler
  // guarda o que vem da rede) e pelo precache em segundo plano no activate. Assim a cura de um shell quebrado
  // (recarregar as janelas presas) acontece 2 a 3 s depois de abrir, antes de o aluno desistir e fechar.
  e.waitUntil(caches.open(CACHE_NAME));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    // gh-videos-v1 = vídeos de execução baixados pelo ALUNO pro offline. NUNCA entra na
    // limpeza de versão: sem esta exceção, cada atualização do app apagaria os downloads.
    // v519: se o cache velho é o da v517 (shell que escondia o app inteiro de quem tem Esforço-alvo 2 a 3), TODAS as
    // janelas recarregam, a visível inclusive: naquela versão não há nada na tela pra interromper.
    // v529: literal quebrado de propósito: o bump automático de versão (GHFlix, 27/09) troca TODA ocorrência da versão atual
    // no arquivo e tinha virado isto em v528, o que recarregaria a janela visível em toda atualização a partir da v528.
    const preso517 = keys.indexOf('metodo-gh-v' + '517') >= 0;
    // v520: caches velhos saem ANTES de recarregar as janelas, senão a navegação acharia o shell velho neles
    // (caches.match procura em todos os caches). Sem cache, a navegação vai à rede e traz o shell novo.
    await Promise.all(keys.filter(k => k !== CACHE_NAME && k !== 'gh-videos-v1' && k !== 'gh-thumbs-v1').map(k => caches.delete(k)));
    await self.clients.claim();
    // v519/v520: shell e assets entram em segundo plano, sem segurar a ativação.
    // v698: só o shell vem forçado da rede ('reload'). Imagem, ícone e os dois .js vão com 'no-cache': o navegador pergunta ao
    // servidor se mudou e, se não mudou, reaproveita o que já tem. Antes cada versão nova baixava tudo de novo (cerca de
    // 1,8 MB por atualização, 1,1 MB só de um logo que o app nem usa mais e saiu da lista).
    caches.open(CACHE_NAME).then(c => Promise.all(ASSETS.map(u => c.add(new Request(u, { cache: (u === './' || u === './index.html') ? 'reload' : 'no-cache' })).catch(() => {})))).catch(() => {});
    // v488 (GH 20/09, aluno preso na v467): quando o SW novo assume, as janelas que NÃO estão
    // na frente do aluno recarregam por aqui, sem depender do JS velho que está rodando nelas.
    // A janela visível fica quieta (pode estar digitando carga); essa o próprio app recarrega.
    try {
      const cs = await self.clients.matchAll({ type: 'window' });
      cs.forEach(c => { try { if ((preso517 || c.visibilityState !== 'visible') && typeof c.navigate === 'function') c.navigate(c.url); } catch (_) {} });
    } catch (_) {}
  })());
});

// v440 (caso Devlin, iPhone/Safari 08/09): "FetchEvent.respondWith received an error: Returned response is null".
// O Safari recusa respondWith que resolve em null/undefined; acontecia quando o cache do shell tinha sido
// esvaziado pelo iOS e a rede falhava. Regra nova: TODO caminho devolve uma Response de verdade.
function _offlineHtml_() {
  return new Response('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="6"><title>M\u00e9todo GH</title><body style="margin:0;background:#0c0c0d;color:#e7e2d8;font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;text-align:center;padding:24px"><div><div style="color:#c9a24b;font-weight:800;letter-spacing:.08em;font-size:14px">M\u00c9TODO GH</div><h2 style="margin:14px 0 8px;font-size:20px">Sem conex\u00e3o agora</h2><p style="color:#9a9aa0;font-size:14px;line-height:1.5;margin:0">N\u00e3o consegui abrir o app. Confere a internet: eu tento de novo sozinho em alguns segundos.</p></div></body></html>',
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}
function _semNull_(p, req) {
  // garante Response: cache do shell pra navegacao, senao pagina offline (navegacao) ou erro de rede (asset)
  return Promise.resolve(p).catch(() => null).then(async r => {
    if (r) return r;
    try { const c = await caches.match(req, { ignoreSearch: true }); if (c) return c; } catch (_) {}
    if (req.mode === 'navigate') {
      try { const shell = (await caches.match('./index.html')) || (await caches.match('./')); if (shell) return shell; } catch (_) {}
      return _offlineHtml_();
    }
    return Response.error();
  });
}

// v448 (pente fino 11/09/2026): medido em producao, o front door do Google as vezes entrega a chamada ao
// Apps Script SEM a query (o script cai na rota padrao e responde "sem action"). Sao ~1.000 por dia, cerca de
// uma por abertura de app: a chamada daquele momento falha (a carga anterior nao aparece, o status do plano
// nao carrega) e o aluno nunca fica sabendo por que. Como TODA chamada ao servidor passa por aqui, este e o
// ponto unico pra consertar: se a resposta vier "sem action", refaz UMA vez. So GET, nunca POST: repetir um
// POST duplicaria gravacao de carga.
async function _gasFetch(req) {
  const r = await fetch(req, { cache: 'no-store' });
  if (req.method !== 'GET') return r;
  // v555: a frase "sem action" só vem do Apps Script. Planilha (CSV do treino e da dieta) e outras respostas do Google passam
  // direto, sem serem lidas duas vezes.
  if (String(req.url || '').indexOf('script.google') === -1 && String(req.url || '').indexOf('metodogh-api.vercel.app') === -1) return r;   // v625: servidor novo repassa o Apps Script
  try {
    const txt = await r.clone().text();
    if (txt && txt.indexOf('sem action') !== -1) {
      return await fetch(req.url, { cache: 'no-store', credentials: 'omit' });
    }
  } catch (_) {}
  return r;
}

self.addEventListener('fetch', e => {
  // v569: vídeos leves de execução (videos-lite/<id>.mp4, no Pages): só rede, nunca no cache do shell (faixas de bytes e 1 MB cada)
  if (e.request.url.includes('/videos-lite/')) return;
  // v613: thumbs de execução (thumbs/<id>.jpg, no Pages): o arquivo de um id nunca muda, então cache-first num cache
  // próprio (gh-thumbs-v1) que a troca de versão NÃO apaga. Só a pasta thumbs/ da raiz (as do GHFlix seguem a regra do GHFlix).
  if (e.request.method === 'GET' && new URL(e.request.url).pathname.indexOf('/thumbs/') === 0) {
    e.respondWith(_semNull_(
      caches.open('gh-thumbs-v1').then(c => c.match(e.request).then(r => r || fetch(e.request).then(resp => {
        if (resp && resp.ok) { try { c.put(e.request, resp.clone()).catch(() => {}); } catch (_) {} }
        return resp;
      }))), e.request
    ));
    return;
  }
  // FONTES (Google Fonts): imutáveis — cache-first, senão caíam na regra 'Google = rede
  // sempre' abaixo e eram baixadas em TODA abertura, bloqueando a primeira pintura.
  if (e.request.url.includes('fonts.googleapis.com') || e.request.url.includes('fonts.gstatic.com')) {
    e.respondWith(_semNull_(
      caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
        if (resp && resp.ok) { const c = resp.clone(); caches.open(CACHE_NAME).then(x => x.put(e.request, c)).catch(() => {}); }
        return resp;
      })), e.request
    ));
    return;
  }
  // URLs do Google Sheets / docs / Apps Script: SEMPRE network direto (sem cache)
  // Se falhar, propaga erro pro app — melhor que servir resposta cacheada/parcial
  // que estava bugando o reload do PWA standalone no iOS (DIETA sumindo).
  if (e.request.url.includes('docs.google.com') || e.request.url.includes('script.google.com') || e.request.url.includes('googleapis.com') || e.request.url.includes('metodogh-api.vercel.app')) {   // v625: servidor novo também é rede sempre
    e.respondWith(_gasFetch(e.request));
    return;
  }
  // GHFlix (aba): catálogo + index mudam toda semana (curadoria/renovação).
  // network-first pra sempre vir fresco online; cache só como fallback offline.
  if (e.request.url.includes('/ghflix/')) {
    e.respondWith(
      fetch(e.request).then(resp => {
        if (resp && resp.ok && e.request.method === 'GET') {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then(c => c.put(e.request, clone)).catch(() => {});
        }
        return resp;
      }).catch(() => caches.match(e.request)).then(r => r || Response.error())
    );
    return;
  }
  // index.html + editor-data.js + substitutos.js: STALE-WHILE-REVALIDATE (2026-07-29, abertura
  // instantânea). Serve o cache NA HORA (zero espera de rede pra pintar o app) e atualiza o cache
  // em background — mudança no shell/banco de exercícios aparece na PRÓXIMA abertura. O dado do
  // protocolo não passa por aqui (gviz/script.google.com = network direto, mais o cache de CSV do
  // próprio app que revalida sozinho), então protocolo novo continua aparecendo na hora.
  if (e.request.url.includes('index.html') || e.request.url.includes('editor-data.js') || e.request.url.includes('substitutos.js') || e.request.mode === 'navigate') {
    // v593: UMA chave por arquivo, sem a query (?sheet=...&tab=..., ?v=N, ?atualiza=...): a página fica em /index.html (a mesma
    // entrada que o precache grava), cada navegação pra outra pasta (calc/, comeco/) fica na sua. Antes cada variação de URL virava
    // uma cópia do shell no cache e o match com ignoreSearch devolvia a cópia mais ANTIGA (a da ativação) até trocar de versão:
    // o shell novo que a revalidação baixava nunca era o servido.
    const chave = (() => { try { const u = new URL(e.request.url); let pth = u.pathname; if (pth.endsWith('/')) pth += 'index.html'; return u.origin + pth; } catch (_) { return e.request.url; } })();
    e.respondWith(_semNull_(
      caches.match(chave).then(cached => {
        // no-cache: revalida com a origem (ETag) em vez de confiar no cache HTTP de
        // 10min do Pages — a atualização em background pegava shell requentado.
        // v440: fetch pela URL (string), nunca pelo Request de navegacao com init (WebKit antigo lancava TypeError).
        const net = fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(resp => {
          if (resp && resp.ok && e.request.method === 'GET') {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then(c => c.put(chave, clone)).catch(() => {});
          }
          return resp;
        }).catch(() => null);
        // cache primeiro (instantâneo); sem cache, espera a rede; rede falhou, _semNull_ cai pro shell/offline
        if (cached) { net.catch(() => {}); return cached; }
        return net;
      }), e.request
    ));
    return;
  }
  // Cache-first pros assets estáticos. ignoreSearch: o precache guarda './' e os
  // assets SEM query, mas a navegacao vem com ?sheet=...&tab=... e os scripts com ?v=N
  // — sem ignoreSearch o fallback offline dava miss e o PWA nao abria.
  e.respondWith(_semNull_(
    caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)), e.request
  ));
});

// ── Aperto de mão de versão: a página pergunta qual versão este SW é. Se o shell
// rodando for mais velho que o SW ativo, a página se recarrega sozinha (auto-update). ──
self.addEventListener('message', event => {
  if (event.data === 'gh_versao' && event.ports && event.ports[0]) {
    event.ports[0].postMessage(CACHE_NAME);
  }
});

// ── Web Push: lembrete de água (e outros futuros pushes do servidor) ──
self.addEventListener('push', event => {
  let data = { title: '💧 Hora da água!', body: 'Já tomou água? Marca +1 copo no app.', tag: 'water-reminder', url: './' };
  try {
    if (event.data) {
      const parsed = event.data.json();
      data = Object.assign(data, parsed);
    }
  } catch (_) {}
  const options = {
    body: data.body,
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    tag: data.tag,
    renotify: true,
    requireInteraction: false,
    data: { url: data.url || './' }
  };
  event.waitUntil(self.registration.showNotification(data.title, options));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  // v780: o endereço vem dentro do aviso. Só vale o próprio app ou página do metodogh.com.br; o resto abre o app.
  let url = './';
  try {
    const u = new URL((event.notification.data && event.notification.data.url) || './', self.registration.scope);
    if (u.origin === self.location.origin || (u.protocol === 'https:' && /(^|\.)metodogh\.com\.br$/.test(u.hostname))) url = u.href;
  } catch (_) {}
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      for (const client of clientList) {
        if (client.url.includes(self.registration.scope) && 'focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(url);
    })
  );
});
