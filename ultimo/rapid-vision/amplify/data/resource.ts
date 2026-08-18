import { type ClientSchema, a, defineData } from "@aws-amplify/backend";

/**
 * Modelo de projeto. O conteúdo do editor (paredes, dispositivos, dados do
 * cliente) fica serializado em `data` (JSON como string) — mantém o
 * PlantaEditor.tsx intocado, ele só ganha carregar/salvar esse blob.
 *
 * Isolamento por empresa: cada projeto pertence a uma `companyId` (o
 * atributo customizado do usuário logado). Só quem é da mesma empresa
 * enxerga os projetos dela — é a base do modelo multi-tenant (cada
 * instalador que assinar o Rapid Vision só vê os próprios projetos).
 */
const schema = a.schema({
  Project: a
    .model({
      name: a.string().required(),
      orderNumber: a.integer(), // número do projeto (pra retomar depois com o cliente)
      clientName: a.string(),
      clientPhone: a.string(),
      companyId: a.string().required(),
      data: a.string().required(), // JSON: { walls, devices, meta, anexos }
    })
    .authorization((allow) => [
      allow.ownerDefinedIn("companyId", { identityClaim: "custom:companyId" }).to(["create", "read", "update", "delete"]),
    ]),

  /**
   * Perfil/marca da empresa — cadastrado uma vez em /empresa, usado em todo
   * orçamento gerado por ela. Um único registro por empresa (id = companyId).
   */
  Company: a
    .model({
      companyId: a.string().required(),
      businessName: a.string(),
      tagline: a.string(),
      address: a.string(),
      phone: a.string(),
      email: a.string(),
      logoKey: a.string(), // caminho do logo no Storage
      solutionTitle: a.string(),
      solutionBullets: a.string().array(),
      footerTagline: a.string(),
      footerServices: a.string(),
      paymentMethodDefault: a.string(),
      paymentTermsDefault: a.string(),
      validityDaysDefault: a.integer(),
      // número do projeto: definido UMA VEZ (projectNumberStart), depois só incrementa
      // (projectNumberNext) — nunca editável de novo depois do primeiro projeto criado.
      projectNumberStart: a.integer(),
      projectNumberNext: a.integer(),
    })
    .authorization((allow) => [
      allow.ownerDefinedIn("companyId", { identityClaim: "custom:companyId" }).to(["create", "read", "update"]),
    ]),

  /**
   * Orçamento comercial — documento separado do projeto técnico (preço muda
   * muito mais rápido que o desenho). Referencia o projeto de origem, mas
   * vive com seu próprio ciclo de vida/edição.
   */
  Quote: a
    .model({
      projectId: a.string().required(),
      companyId: a.string().required(),
      itemsJson: a.string().required(), // JSON: itens do projeto + catálogo + avulsos, com preço
      laborCost: a.float(),
      paymentMethod: a.string(),
      paymentTerms: a.string(),
      validityDays: a.integer(),
      emittedAt: a.string(),
    })
    .authorization((allow) => [
      allow.ownerDefinedIn("companyId", { identityClaim: "custom:companyId" }).to(["create", "read", "update", "delete"]),
    ]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: "userPool",
  },
});
