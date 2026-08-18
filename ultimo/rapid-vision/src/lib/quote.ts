import type { ProjectData } from "@/components/PlantaEditor";
import { isArch, wallLength, cableRoute, DEVICE_INFO, type DeviceKind } from "@/lib/planta";
import { findModel, isCam, recommendDVR } from "@/lib/intelbras";
import { recommendCentral } from "@/lib/alarme";

export type QuoteItem = {
  id: string;
  desc: string;
  qtd: number;
  preco: number;
  origem: "projeto" | "catalogo" | "avulso";
};

let seq = 0;
const nextId = () => `q${Date.now().toString(36)}${(seq++).toString(36)}`;

/**
 * Monta a lista base de itens do orçamento a partir do projeto: agrupa
 * equipamentos por modelo (ou tipo genérico quando sem modelo Intelbras
 * selecionado), soma metros de parede/cabo, e inclui o gravador e a central
 * de alarme recomendados — a mesma lógica que já aparece no resumo do
 * editor, só reorganizada em formato de item de orçamento com preço zerado
 * pra empresa preencher.
 */
export function baseQuoteItems(data: ProjectData): QuoteItem[] {
  const itens: QuoteItem[] = [];
  const equipamentos = data.devices.filter((d) => !isArch(d.kind));

  // agrupa por (tipo, modelo) — evita uma linha por câmera individual quando repetem modelo
  const grupos = new Map<string, { desc: string; qtd: number }>();
  for (const d of equipamentos) {
    const modelo = d.model ? findModel(d.model) : undefined;
    const desc = modelo ? modelo.modelo + " — " + modelo.tipo : DEVICE_INFO[d.kind as DeviceKind]?.label ?? d.kind;
    const chave = `${d.kind}:${desc}`;
    const atual = grupos.get(chave);
    if (atual) atual.qtd += 1;
    else grupos.set(chave, { desc, qtd: 1 });
  }
  for (const { desc, qtd } of grupos.values()) {
    itens.push({ id: nextId(), desc, qtd, preco: 0, origem: "projeto" });
  }

  // gravador recomendado
  const cams = data.devices
    .filter((d) => isCam(d.kind))
    .map((d) => (d.model ? findModel(d.model) : undefined))
    .map((m) => (m ? { tecnologia: m.tecnologia, resolucao: m.resolucao } : { tecnologia: "HDCVI", resolucao: "1080p" }));
  const dvr = recommendDVR(cams);
  if (dvr && dvr.recorder.modelo !== "—") {
    itens.push({ id: nextId(), desc: `Gravador ${dvr.recorder.modelo} (${dvr.recorder.tipo})`, qtd: 1, preco: 0, origem: "projeto" });
  }

  // central de alarme recomendada
  const nSensores = data.devices.filter((d) => d.kind === "sensor").length;
  const central = recommendCentral(nSensores);
  if (central) {
    itens.push({ id: nextId(), desc: `Central de alarme ${central.central.modelo}`, qtd: 1, preco: 0, origem: "projeto" });
  }

  // cabo de vídeo (câmera → DVR mais próximo)
  const dvrs = data.devices.filter((d) => d.kind === "dvr");
  if (dvrs.length) {
    const metrosVideo = data.devices
      .filter((d) => isCam(d.kind))
      .reduce((soma, cam) => {
        const alvo = dvrs.reduce((best, c) => (Math.hypot(c.x - cam.x, c.y - cam.y) < Math.hypot(best.x - cam.x, best.y - cam.y) ? c : best));
        return soma + cableRoute(cam, alvo).meters;
      }, 0);
    if (metrosVideo > 0) {
      const comFolga = Math.round(metrosVideo * 1.15);
      itens.push({ id: nextId(), desc: `Cabo de vídeo (rolo 305m) — ${comFolga}m com folga`, qtd: Math.max(1, Math.ceil(comFolga / 305)), preco: 0, origem: "projeto" });
    }
  }

  // cabo de alarme (sensor/sirene → central mais próxima)
  const centrais = data.devices.filter((d) => d.kind === "teclado");
  if (centrais.length) {
    const metrosAlarme = data.devices
      .filter((d) => d.kind === "sensor" || d.kind === "alarme")
      .reduce((soma, s) => {
        const alvo = centrais.reduce((best, c) => (Math.hypot(c.x - s.x, c.y - s.y) < Math.hypot(best.x - s.x, best.y - s.y) ? c : best));
        return soma + cableRoute(s, alvo).meters;
      }, 0);
    if (metrosAlarme > 0) {
      const comFolga = Math.round(metrosAlarme * 1.15);
      itens.push({ id: nextId(), desc: `Cabo de alarme — ${comFolga}m com folga`, qtd: 1, preco: 0, origem: "projeto" });
    }
  }

  const metrosParede = data.walls.reduce((a, w) => a + wallLength(w), 0);
  if (metrosParede > 0) {
    itens.push({ id: nextId(), desc: "Instalação — perímetro de parede desenhado", qtd: Math.round(metrosParede), preco: 0, origem: "projeto" });
  }

  return itens;
}
