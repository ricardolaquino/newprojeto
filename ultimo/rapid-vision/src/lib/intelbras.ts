import type { DeviceKind } from "./planta";

export type CamModel = {
  modelo: string;
  tipo: Extract<DeviceKind, "bullet" | "dome" | "speed" | "fisheye" | "wifi">;
  tecnologia: string;
  resolucao: string;
  lente: string;
  fov: number; // abertura horizontal máxima (graus)
  ir: number; // alcance máximo do infravermelho (m)
};

/** Catálogo Intelbras — abertura horizontal máxima e alcance do IR por modelo. */
export const INTELBRAS: CamModel[] = [
  { modelo: "VHD 1120 B G7", tipo: "bullet", tecnologia: "HDCVI", resolucao: "720p", lente: "2.8 mm", fov: 109, ir: 20 },
  { modelo: "VHD 1120 D G7", tipo: "dome", tecnologia: "HDCVI", resolucao: "720p", lente: "2.8 mm", fov: 109, ir: 20 },
  { modelo: "VHD 1220 B G7", tipo: "bullet", tecnologia: "HDCVI", resolucao: "1080p", lente: "2.8 mm", fov: 103, ir: 20 },
  { modelo: "VHD 1220 D G7", tipo: "dome", tecnologia: "HDCVI", resolucao: "1080p", lente: "2.8 mm", fov: 103, ir: 20 },
  { modelo: "VHD 3130 B G6", tipo: "bullet", tecnologia: "HDCVI", resolucao: "720p", lente: "3.6 mm", fov: 85, ir: 30 },
  { modelo: "VHD 3131 B G6", tipo: "bullet", tecnologia: "HDCVI", resolucao: "1080p", lente: "3.6 mm", fov: 85, ir: 30 },
  { modelo: "VHD 3230 D G6", tipo: "dome", tecnologia: "HDCVI", resolucao: "1080p", lente: "2.8 mm", fov: 103, ir: 30 },
  { modelo: "VHD 3230 VF G6", tipo: "bullet", tecnologia: "HDCVI", resolucao: "1080p", lente: "2.7–13.5 mm", fov: 104, ir: 40 },
  { modelo: "VHL 1120 B", tipo: "bullet", tecnologia: "HDCVI", resolucao: "720p", lente: "2.8 mm", fov: 109, ir: 20 },
  { modelo: "VHL 1220 B", tipo: "bullet", tecnologia: "HDCVI", resolucao: "1080p", lente: "2.8 mm", fov: 103, ir: 20 },
  { modelo: "VHL 1220 D", tipo: "dome", tecnologia: "HDCVI", resolucao: "1080p", lente: "2.8 mm", fov: 103, ir: 20 },
  { modelo: "VIP 1130 B G4", tipo: "bullet", tecnologia: "IP", resolucao: "1 MP", lente: "2.8 mm", fov: 95, ir: 30 },
  { modelo: "VIP 1230 B G4", tipo: "bullet", tecnologia: "IP", resolucao: "2 MP", lente: "2.8 mm", fov: 103, ir: 30 },
  { modelo: "VIP 1230 D G4", tipo: "dome", tecnologia: "IP", resolucao: "2 MP", lente: "2.8 mm", fov: 103, ir: 30 },
  { modelo: "VIP 1430 B", tipo: "bullet", tecnologia: "IP", resolucao: "4 MP", lente: "2.8 mm", fov: 100, ir: 30 },
  { modelo: "VIP 1430 D", tipo: "dome", tecnologia: "IP", resolucao: "4 MP", lente: "2.8 mm", fov: 100, ir: 30 },
  { modelo: "VIP 1220 B SD", tipo: "bullet", tecnologia: "IP", resolucao: "2 MP", lente: "2.8 mm", fov: 103, ir: 30 },
  { modelo: "VIP 1220 D SD", tipo: "dome", tecnologia: "IP", resolucao: "2 MP", lente: "2.8 mm", fov: 103, ir: 30 },
  { modelo: "VIP 3230 B G2", tipo: "bullet", tecnologia: "IP", resolucao: "2 MP", lente: "2.8 mm", fov: 103, ir: 30 },
  { modelo: "VIP 3230 D G2", tipo: "dome", tecnologia: "IP", resolucao: "2 MP", lente: "2.8 mm", fov: 103, ir: 30 },
  { modelo: "VIP 3430 B G2", tipo: "bullet", tecnologia: "IP", resolucao: "4 MP", lente: "2.8 mm", fov: 100, ir: 30 },
  { modelo: "VIP 3430 D G2", tipo: "dome", tecnologia: "IP", resolucao: "4 MP", lente: "2.8 mm", fov: 100, ir: 30 },
  { modelo: "VIP 3430 Z G2", tipo: "bullet", tecnologia: "IP", resolucao: "4 MP", lente: "2.7–13.5 mm", fov: 110, ir: 40 },
  { modelo: "VIP 3260 Z", tipo: "bullet", tecnologia: "IP", resolucao: "2 MP", lente: "2.7–13.5 mm", fov: 112, ir: 60 },
  { modelo: "VIP 5450 Z", tipo: "bullet", tecnologia: "IP", resolucao: "4 MP", lente: "2.7–13.5 mm", fov: 110, ir: 50 },
  { modelo: "VIP 5216 SD IR", tipo: "speed", tecnologia: "IP", resolucao: "2 MP", lente: "4.8–76.8 mm", fov: 63, ir: 100 },
  { modelo: "VIP 5232 SD IR", tipo: "speed", tecnologia: "IP", resolucao: "2 MP", lente: "4.8–153.6 mm", fov: 63, ir: 150 },
  { modelo: "VIP 5232 SD IA G2", tipo: "speed", tecnologia: "IP", resolucao: "1080p", lente: "4.8–153.6 mm", fov: 63, ir: 150 },
  { modelo: "VIP S3020 FE", tipo: "fisheye", tecnologia: "IP", resolucao: "3 MP", lente: "1.6 mm", fov: 360, ir: 10 },
  { modelo: "VIP S4020 FE", tipo: "fisheye", tecnologia: "IP", resolucao: "4 MP", lente: "1.6 mm", fov: 360, ir: 10 },
  { modelo: "iM3", tipo: "bullet", tecnologia: "IP", resolucao: "3 MP", lente: "2.8 mm", fov: 100, ir: 30 },
  { modelo: "iM5 S", tipo: "bullet", tecnologia: "IP", resolucao: "5 MP", lente: "2.8 mm", fov: 100, ir: 30 },
  { modelo: "iM7", tipo: "bullet", tecnologia: "IP", resolucao: "4 MP", lente: "2.8 mm", fov: 100, ir: 30 },
  { modelo: "Mibo IM4", tipo: "wifi", tecnologia: "Wi-Fi", resolucao: "4 MP", lente: "4.0 mm", fov: 86, ir: 10 },
  { modelo: "Mibo IM4 C", tipo: "wifi", tecnologia: "Wi-Fi", resolucao: "4 MP", lente: "4.0 mm", fov: 86, ir: 10 },
  { modelo: "Mibo IM5 SC", tipo: "wifi", tecnologia: "Wi-Fi", resolucao: "5 MP", lente: "4.0 mm", fov: 90, ir: 10 },
  { modelo: "Mibo IM7", tipo: "wifi", tecnologia: "Wi-Fi", resolucao: "7 MP", lente: "4.0 mm", fov: 106, ir: 10 },
];

export const CAM_KINDS: DeviceKind[] = ["bullet", "dome", "speed", "fisheye", "wifi"];
export const isCam = (k: DeviceKind) => CAM_KINDS.includes(k);

export const modelsFor = (k: DeviceKind) => INTELBRAS.filter((m) => m.tipo === k);
export const findModel = (nome: string) => INTELBRAS.find((m) => m.modelo === nome);

/** Converte a string de resolução do catálogo de câmeras num número de MP comparável. */
function parseResolutionMP(resolucao: string): number {
  if (resolucao.includes("MP")) return parseFloat(resolucao);
  if (resolucao === "1080p") return 2;
  if (resolucao === "720p") return 1;
  return 1;
}

export type RecorderModel = {
  modelo: string;
  tipo: "DVR" | "NVR";
  canais: number;
  /** Tecnologias de câmera aceitas nos canais principais. */
  tecnologias: ("HDCVI" | "IP")[];
  maxResolucaoMP: number;
  status: "Em linha" | "Phase In";
};

/**
 * Catálogo curado (não exaustivo) de gravadores Intelbras "em linha", a partir da
 * tabela comparativa oficial (backend.intelbras.com, 2025-06). Cobre as faixas de
 * 4/8/16/32 canais para DVR (linha MHDX) e NVR (linha NVD/iNVD).
 */
export const RECORDERS: RecorderModel[] = [
  // DVR — HDCVI/AHD/TVI + canais IP adicionais
  { modelo: "MHDX 1104-C", tipo: "DVR", canais: 4, tecnologias: ["HDCVI", "IP"], maxResolucaoMP: 2, status: "Em linha" },
  { modelo: "MHDX 3104-C", tipo: "DVR", canais: 4, tecnologias: ["HDCVI", "IP"], maxResolucaoMP: 6, status: "Em linha" },
  { modelo: "MHDX 1108-C", tipo: "DVR", canais: 8, tecnologias: ["HDCVI", "IP"], maxResolucaoMP: 2, status: "Em linha" },
  { modelo: "MHDX 3108-C", tipo: "DVR", canais: 8, tecnologias: ["HDCVI", "IP"], maxResolucaoMP: 6, status: "Em linha" },
  { modelo: "iMHDX 5108", tipo: "DVR", canais: 8, tecnologias: ["HDCVI", "IP"], maxResolucaoMP: 8, status: "Em linha" },
  { modelo: "MHDX 1116-C", tipo: "DVR", canais: 16, tecnologias: ["HDCVI", "IP"], maxResolucaoMP: 2, status: "Em linha" },
  { modelo: "MHDX 3116-C", tipo: "DVR", canais: 16, tecnologias: ["HDCVI", "IP"], maxResolucaoMP: 6, status: "Em linha" },
  { modelo: "iMHDX 5116", tipo: "DVR", canais: 16, tecnologias: ["HDCVI", "IP"], maxResolucaoMP: 8, status: "Em linha" },
  { modelo: "MHDX 1232", tipo: "DVR", canais: 32, tecnologias: ["HDCVI", "IP"], maxResolucaoMP: 2, status: "Em linha" },
  { modelo: "iMHDX 3132", tipo: "DVR", canais: 32, tecnologias: ["HDCVI", "IP"], maxResolucaoMP: 6, status: "Em linha" },
  // NVR — somente câmeras IP
  { modelo: "NVD 1404", tipo: "NVR", canais: 4, tecnologias: ["IP"], maxResolucaoMP: 8, status: "Em linha" },
  { modelo: "NVD 1408", tipo: "NVR", canais: 8, tecnologias: ["IP"], maxResolucaoMP: 8, status: "Em linha" },
  { modelo: "NVD 1516", tipo: "NVR", canais: 16, tecnologias: ["IP"], maxResolucaoMP: 8, status: "Phase In" },
  { modelo: "iNVD 1016", tipo: "NVR", canais: 16, tecnologias: ["IP"], maxResolucaoMP: 8, status: "Em linha" },
  { modelo: "NVD 3316-P", tipo: "NVR", canais: 16, tecnologias: ["IP"], maxResolucaoMP: 8, status: "Em linha" },
  { modelo: "NVD 1432", tipo: "NVR", canais: 32, tecnologias: ["IP"], maxResolucaoMP: 8, status: "Em linha" },
  { modelo: "iNVD 3032", tipo: "NVR", canais: 32, tecnologias: ["IP"], maxResolucaoMP: 16, status: "Em linha" },
];

const CHANNEL_TIERS = [4, 8, 16, 32, 64];

export type CameraForReco = { tecnologia: string; resolucao: string };

/**
 * Recomenda o gravador em linha mais simples que atende a quantidade, tecnologia e
 * resolução das câmeras do projeto. Retorna null se não houver câmera nenhuma.
 */
export function recommendDVR(cameras: CameraForReco[]): {
  recorder: RecorderModel;
  motivo: string;
} | null {
  if (!cameras.length) return null;
  const maxMP = Math.max(...cameras.map((c) => parseResolutionMP(c.resolucao)));
  const hasHDCVI = cameras.some((c) => c.tecnologia === "HDCVI" || c.tecnologia === "Wi-Fi");
  const hasIP = cameras.some((c) => c.tecnologia === "IP");
  const tier = CHANNEL_TIERS.find((t) => t >= cameras.length) ?? 64;

  // Wi-Fi (Mibo) grava via app/nuvem própria, não entra em DVR/NVR — só conta como aviso.
  const soWifi = cameras.every((c) => c.tecnologia === "Wi-Fi");
  if (soWifi) {
    return {
      recorder: { modelo: "—", tipo: "NVR", canais: 0, tecnologias: [], maxResolucaoMP: 0, status: "Em linha" },
      motivo: "Câmeras Wi-Fi (linha Mibo) gravam por app/nuvem própria — não precisam de DVR/NVR.",
    };
  }

  const wantType: "DVR" | "NVR" = hasHDCVI ? "DVR" : "NVR";
  const candidates = RECORDERS.filter(
    (r) => r.tipo === wantType && r.canais >= tier && r.maxResolucaoMP >= maxMP,
  ).sort((a, b) => a.canais - b.canais || a.maxResolucaoMP - b.maxResolucaoMP);

  const pick = candidates[0];
  if (!pick) {
    // não achou no catálogo curado — sobe pro maior canal/resolução conhecido do tipo certo
    const fallback = RECORDERS.filter((r) => r.tipo === wantType).sort((a, b) => b.canais - a.canais)[0];
    return fallback
      ? { recorder: fallback, motivo: "Projeto grande — confira modelos de maior porte com o fornecedor." }
      : null;
  }

  const motivo = hasIP && wantType === "DVR" ? "Mistura HDCVI + IP → DVR híbrido" : `${tier} canais, até ${maxMP}MP`;
  return { recorder: pick, motivo };
}

