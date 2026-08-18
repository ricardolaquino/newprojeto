export type CatalogItem = { cat: string; nome: string };

/**
 * Catálogo curado (não exaustivo) de acessórios/opcionais, a partir das
 * linhas reais da Intelbras em CFTV, controle de acesso, alarme, telefonia
 * e interfonia. Base pra busca no orçamento — cresce com o tempo.
 */
export const CATALOGO: CatalogItem[] = [
  // CFTV — acessórios
  { cat: "CFTV", nome: "Caixa de passagem CFTV VBOX 1100 (interna)" },
  { cat: "CFTV", nome: "Caixa de passagem CFTV VBOX 1100 Black (externa, IP66)" },
  { cat: "CFTV", nome: "Caixa de passagem CFTV VBOX 5000 E" },
  { cat: "CFTV", nome: "Conector BNC macho mola/parafuso (pacote 10un)" },
  { cat: "CFTV", nome: "Conector BNC macho com borne (pacote 10un)" },
  { cat: "CFTV", nome: "Conector P4 macho (fonte de câmera)" },
  { cat: "CFTV", nome: "Pino Jack RJ-45 CAT5e (pacote 50un)" },
  { cat: "CFTV", nome: "Pino Jack RJ-45 CAT6 (pacote 50un)" },
  { cat: "CFTV", nome: "Balun passivo VB 1001 WP (par)" },
  { cat: "CFTV", nome: "Bracket de poste XSD 201" },
  { cat: "CFTV", nome: "Fonte de alimentação 12V 1A p/ câmera" },
  { cat: "CFTV", nome: "Fonte de alimentação 12V 5A (multi-câmeras)" },
  { cat: "CFTV", nome: "No-break/filtro de linha p/ CFTV" },
  { cat: "CFTV", nome: "HD para DVR/NVR 1TB (WD Purple)" },
  { cat: "CFTV", nome: "HD para DVR/NVR 2TB (WD Purple)" },
  { cat: "CFTV", nome: "HD para DVR/NVR 4TB (WD Purple)" },
  { cat: "CFTV", nome: "Suporte de parede p/ speed dome" },
  { cat: "CFTV", nome: "Microfone para CFTV (captação de áudio)" },
  { cat: "CFTV", nome: "Kit organizador de cabos VB 1016 WP (16 câmeras)" },
  // Controle de acesso
  { cat: "Controle de acesso", nome: "Fechadura eletroímã 180kg" },
  { cat: "Controle de acesso", nome: "Fechadura eletroímã 280kg" },
  { cat: "Controle de acesso", nome: "Fechadura digital biometria/senha/tag" },
  { cat: "Controle de acesso", nome: "Controlador de acesso Digiprox SA 202" },
  { cat: "Controle de acesso", nome: "Catraca eletrônica" },
  { cat: "Controle de acesso", nome: "Botoeira de saída inox BT 5001" },
  { cat: "Controle de acesso", nome: "Chaveiro de aproximação Tag RFID TH 1000 (10un)" },
  { cat: "Controle de acesso", nome: "Fonte carregadora 12V 2A com temporizador" },
  { cat: "Controle de acesso", nome: "Bateria selada 12V 7A (backup fechadura)" },
  { cat: "Controle de acesso", nome: "Leitor biométrico" },
  // Alarme
  { cat: "Alarme", nome: "Sensor magnético sem fio (porta/janela)" },
  { cat: "Alarme", nome: "Sensor infravermelho passivo (IVP)" },
  { cat: "Alarme", nome: "Sirene sem fio p/ central" },
  { cat: "Alarme", nome: "Controle remoto XAC" },
  { cat: "Alarme", nome: "Bateria selada 12V p/ central de alarme" },
  // Telefonia
  { cat: "Telefonia", nome: "Central telefônica PABX (2 linhas / 4 ramais)" },
  { cat: "Telefonia", nome: "Terminal telefônico com fio" },
  { cat: "Telefonia", nome: "Ramal sem fio" },
  { cat: "Telefonia", nome: "Cabo telefônico (rolo)" },
  // Interfonia
  { cat: "Interfonia", nome: "Porteiro eletrônico (uso residencial)" },
  { cat: "Interfonia", nome: "Porteiro IP (RFID + PoE)" },
  { cat: "Interfonia", nome: "Videoporteiro" },
  { cat: "Interfonia", nome: "Interfone residencial (kit 2 pontos)" },
  { cat: "Interfonia", nome: "Mola hidráulica aérea p/ porta/portão" },
];

/** Busca por substring no nome, agrupado por categoria (na ordem em que aparecem). */
export function searchCatalogo(termo: string): Record<string, CatalogItem[]> {
  const t = termo.trim().toLowerCase();
  if (!t) return {};
  const achados = CATALOGO.filter((i) => i.nome.toLowerCase().includes(t));
  const porCategoria: Record<string, CatalogItem[]> = {};
  for (const item of achados) {
    (porCategoria[item.cat] ??= []).push(item);
  }
  return porCategoria;
}
