export type CentralModel = {
  modelo: string;
  tipo: "não monitorada" | "monitorada";
  zonasComFio: number;
  zonasSemFio: number;
  status: "Em linha";
};

/**
 * Catálogo curado (não exaustivo) de centrais de alarme Intelbras, a partir do guia
 * oficial de compatibilidade (backend.intelbras.com/.../guia_de_compatibilidade_
 * centrais_de_alarme_e_acessorios.pdf). Linha ANM = não monitorada (mais simples/
 * barata); linha AMT = monitorada (reporta pra empresa de monitoramento).
 */
export const CENTRAIS: CentralModel[] = [
  { modelo: "ANM 2003", tipo: "não monitorada", zonasComFio: 1, zonasSemFio: 2, status: "Em linha" },
  { modelo: "ANM 2004 MF", tipo: "não monitorada", zonasComFio: 2, zonasSemFio: 2, status: "Em linha" },
  { modelo: "ANM 2008 MF", tipo: "não monitorada", zonasComFio: 4, zonasSemFio: 4, status: "Em linha" },
  { modelo: "AMT 2008 RF", tipo: "monitorada", zonasComFio: 8, zonasSemFio: 8, status: "Em linha" },
  { modelo: "AMT 2010", tipo: "monitorada", zonasComFio: 10, zonasSemFio: 16, status: "Em linha" },
  { modelo: "AMT 1016 NET", tipo: "monitorada", zonasComFio: 16, zonasSemFio: 16, status: "Em linha" },
  { modelo: "AMT 2018 EG", tipo: "monitorada", zonasComFio: 18, zonasSemFio: 24, status: "Em linha" },
  { modelo: "AMT 4010 SMART", tipo: "monitorada", zonasComFio: 6, zonasSemFio: 48, status: "Em linha" },
];

/**
 * Recomenda a central mais simples (preferindo não monitorada) que tenha zonas com
 * fio suficientes para a quantidade de sensores do projeto. Um por sensor — sirene
 * não consome zona (liga na saída de PGM da própria central).
 */
export function recommendCentral(sensorCount: number): { central: CentralModel; motivo: string } | null {
  if (!sensorCount) return null;
  const candidates = CENTRAIS.filter((c) => c.zonasComFio >= sensorCount).sort(
    (a, b) => a.zonasComFio - b.zonasComFio,
  );
  const pick = candidates[0];
  if (!pick) {
    const fallback = CENTRAIS.reduce((best, c) => (c.zonasComFio > best.zonasComFio ? c : best));
    return { central: fallback, motivo: "Projeto grande — considere expansores de zona com o fornecedor." };
  }
  return { central: pick, motivo: `${sensorCount} sensor(es) com fio, ${pick.zonasComFio} zonas disponíveis` };
}
