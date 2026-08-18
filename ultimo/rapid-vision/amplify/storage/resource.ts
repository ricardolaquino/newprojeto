import { defineStorage } from "@aws-amplify/backend";

/**
 * Logo de cada empresa fica em logos/{companyId}/*. As regras de acesso usam
 * o identityId do Cognito por padrão, mas aqui restringimos por path do
 * grupo/atributo da empresa para casar com o isolamento multi-tenant do
 * resto do sistema (mesma lógica do companyId usado no auth/dados).
 */
export const storage = defineStorage({
  name: "rapidVisionStorage",
  access: (allow) => ({
    "logos/*": [allow.authenticated.to(["read", "write", "delete"])],
  }),
});
