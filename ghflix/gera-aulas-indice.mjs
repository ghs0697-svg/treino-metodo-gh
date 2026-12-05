// Gera ghflix/aulas-indice.json: só os vídeos que o mapa aulas-exercicio.json referencia
// (nome, sub_tipo, drive_id, data, dur). O app carrega isso (KB) em vez do indice.json inteiro (1,4 MB).
// Roda no ghflix-deploy.sh (todo deploy) e depois de mexer no mapa de aulas.
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const dir = path.dirname(fileURLToPath(import.meta.url));
const mapa = JSON.parse(fs.readFileSync(path.join(dir, 'aulas-exercicio.json'), 'utf8'));
const idx = JSON.parse(fs.readFileSync(path.join(dir, 'indice.json'), 'utf8'));
const videos = idx.videos || {};
const ids = new Set(); Object.values(mapa).forEach(arr => (arr || []).forEach(id => ids.add(String(id))));
const out = { gerado: new Date().toISOString(), total: 0, videos: {}, ausentes: [] };
let faltando = 0;
for (const id of ids) { const v = videos[id]; if (!v) { faltando++; out.ausentes.push(id); continue; }
  const o = { nome: v.nome || '', sub_tipo: v.sub_tipo || '', drive_id: v.drive_id || '' };
  // data de postagem e duração: o card "Aulas do GH sobre esse exercício" mostra "Postado em dd/mm/aaaa · m:ss" (pedido do GH, Site 05/12)
  if (/^\d{4}-\d{2}-\d{2}/.test(String(v.data || ''))) o.data = String(v.data).slice(0, 10);
  if (Number(v.dur) > 0) o.dur = Math.round(Number(v.dur));
  out.videos[id] = o; out.total++; }
fs.writeFileSync(path.join(dir, 'aulas-indice.json'), JSON.stringify(out));
console.log(`aulas-indice.json: ${out.total} vídeos referenciados (${faltando} ids do mapa sem entrada no índice) | ${fs.statSync(path.join(dir, 'aulas-indice.json')).size} bytes`);
