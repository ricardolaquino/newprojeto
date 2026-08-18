import { generateClient } from "aws-amplify/data";
import type { Schema } from "../../amplify/data/resource";
import type { QuoteItem } from "@/lib/quote";

const client = generateClient<Schema>();

export type QuotePayload = {
  items: QuoteItem[];
  laborCost: number;
  paymentMethod: string;
  paymentTerms: string;
  validityDays: number;
  emittedAt: string;
};

/** Busca o orçamento mais recente já salvo pra um projeto (um projeto pode gerar vários ao longo do tempo; aqui pegamos o último). */
export async function loadLatestQuote(projectId: string): Promise<{ id: string; payload: QuotePayload } | null> {
  const { data } = await client.models.Quote.list({ filter: { projectId: { eq: projectId } } });
  if (!data.length) return null;
  const mais_recente = [...data].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0];
  return {
    id: mais_recente.id,
    payload: {
      items: JSON.parse(mais_recente.itemsJson) as QuoteItem[],
      laborCost: mais_recente.laborCost ?? 0,
      paymentMethod: mais_recente.paymentMethod ?? "",
      paymentTerms: mais_recente.paymentTerms ?? "",
      validityDays: mais_recente.validityDays ?? 7,
      emittedAt: mais_recente.emittedAt ?? new Date().toISOString().slice(0, 10),
    },
  };
}

export async function saveQuote(
  quoteId: string | null,
  projectId: string,
  companyId: string,
  payload: QuotePayload,
): Promise<string> {
  const base = {
    projectId,
    companyId,
    itemsJson: JSON.stringify(payload.items),
    laborCost: payload.laborCost,
    paymentMethod: payload.paymentMethod,
    paymentTerms: payload.paymentTerms,
    validityDays: payload.validityDays,
    emittedAt: payload.emittedAt,
  };
  if (quoteId) {
    await client.models.Quote.update({ id: quoteId, ...base });
    return quoteId;
  }
  const { data, errors } = await client.models.Quote.create(base);
  if (errors?.length || !data) throw new Error(errors?.map((e) => e.message).join("; ") ?? "Falha ao salvar orçamento");
  return data.id;
}
