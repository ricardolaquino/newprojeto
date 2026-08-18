import { generateClient } from "aws-amplify/data";
import { fetchUserAttributes } from "aws-amplify/auth";
import type { Schema } from "../../amplify/data/resource";
import type { ProjectData } from "@/components/PlantaEditor";
import { nextProjectNumber } from "@/lib/company";

const client = generateClient<Schema>();

export type ProjectSummary = {
  id: string;
  name: string;
  orderNumber: number | null;
  clientName: string | null;
  updatedAt: string;
};

/** ID da empresa do usuário logado (atributo customizado do Cognito). */
export async function getCompanyId(): Promise<string> {
  const attrs = await fetchUserAttributes();
  const id = attrs["custom:companyId"];
  if (!id) throw new Error("Usuário sem empresa vinculada (custom:companyId ausente)");
  return id;
}

export async function listProjects(): Promise<ProjectSummary[]> {
  const { data, errors } = await client.models.Project.list();
  if (errors?.length) throw new Error(errors.map((e) => e.message).join("; "));
  return (data ?? [])
    .map((p) => ({
      id: p.id,
      name: p.name,
      orderNumber: p.orderNumber ?? null,
      clientName: p.clientName ?? null,
      updatedAt: p.updatedAt,
    }))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function createProject(name: string, companyId: string): Promise<string> {
  // número sequencial vem do contador configurado uma vez em /empresa — nunca reinicia em 1
  const nextNumber = await nextProjectNumber(companyId);
  const empty: ProjectData = {
    walls: [],
    devices: [],
    meta: { titulo: "PROJETO DE SISTEMA CFTV", empresa: "", cliente: "", telefone: "", pedido: "", loja: "", endereco: "" },
    anexos: [],
  };
  const { data, errors } = await client.models.Project.create({
    name,
    orderNumber: nextNumber,
    companyId,
    data: JSON.stringify(empty),
  });
  if (errors?.length || !data) throw new Error(errors?.map((e) => e.message).join("; ") ?? "Falha ao criar projeto");
  return data.id;
}

export async function loadProject(id: string): Promise<{ name: string; orderNumber: number | null; data: ProjectData } | null> {
  const { data, errors } = await client.models.Project.get({ id });
  if (errors?.length) throw new Error(errors.map((e) => e.message).join("; "));
  if (!data) return null;
  return { name: data.name, orderNumber: data.orderNumber ?? null, data: JSON.parse(data.data) as ProjectData };
}

export async function saveProject(id: string, projectData: ProjectData): Promise<void> {
  const { errors } = await client.models.Project.update({
    id,
    data: JSON.stringify(projectData),
    clientName: projectData.meta.cliente || undefined,
  });
  if (errors?.length) throw new Error(errors.map((e) => e.message).join("; "));
}

export async function deleteProject(id: string): Promise<void> {
  const { errors } = await client.models.Project.delete({ id });
  if (errors?.length) throw new Error(errors.map((e) => e.message).join("; "));
}
