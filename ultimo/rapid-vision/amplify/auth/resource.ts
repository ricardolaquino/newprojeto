import { defineAuth } from "@aws-amplify/backend";

/**
 * Autenticação por e-mail/senha (Cognito). Cada usuário pertence a uma
 * empresa (companyId, definido como atributo customizado) — é isso que
 * separa os projetos de cada instalador/empresa que assinar o Rapid Vision.
 */
export const auth = defineAuth({
  loginWith: {
    email: true,
  },
  userAttributes: {
    "custom:companyId": {
      dataType: "String",
      mutable: true,
    },
    "custom:companyName": {
      dataType: "String",
      mutable: true,
    },
  },
});
