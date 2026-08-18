import { generateClient } from "aws-amplify/data";
import { uploadData, getUrl } from "aws-amplify/storage";
import type { Schema } from "../../amplify/data/resource";

const client = generateClient<Schema>();

export type CompanyProfile = {
  id: string;
  businessName: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  logoKey: string | null;
  solutionTitle: string;
  solutionBullets: string[];
  footerTagline: string;
  footerServices: string;
  paymentMethodDefault: string;
  paymentTermsDefault: string;
  validityDaysDefault: number;
  projectNumberStart: number | null;
  projectNumberNext: number | null;
};

const PADRAO: Omit<CompanyProfile, "id"> = {
  businessName: "",
  tagline: "",
  address: "",
  phone: "",
  email: "",
  logoKey: null,
  solutionTitle: "Solução completa",
  solutionBullets: ["Equipamentos originais", "Instalação especializada", "Nota fiscal · Garantia dos equipamentos e do serviço"],
  footerTagline: "Solução completa em segurança eletrônica",
  footerServices: "Equipamentos · Projeto · Instalação · Nota Fiscal · Garantia",
  paymentMethodDefault: "",
  paymentTermsDefault: "",
  validityDaysDefault: 7,
  projectNumberStart: null,
  projectNumberNext: null,
};

export async function getCompanyProfile(companyId: string): Promise<CompanyProfile> {
  const { data } = await client.models.Company.get({ id: companyId });
  if (!data) return { id: companyId, ...PADRAO };
  return {
    id: data.id,
    businessName: data.businessName ?? "",
    tagline: data.tagline ?? "",
    address: data.address ?? "",
    phone: data.phone ?? "",
    email: data.email ?? "",
    logoKey: data.logoKey ?? null,
    solutionTitle: data.solutionTitle ?? PADRAO.solutionTitle,
    solutionBullets: (data.solutionBullets?.filter((b): b is string => !!b)) ?? PADRAO.solutionBullets,
    footerTagline: data.footerTagline ?? PADRAO.footerTagline,
    footerServices: data.footerServices ?? PADRAO.footerServices,
    paymentMethodDefault: data.paymentMethodDefault ?? "",
    paymentTermsDefault: data.paymentTermsDefault ?? "",
    validityDaysDefault: data.validityDaysDefault ?? 7,
    projectNumberStart: data.projectNumberStart ?? null,
    projectNumberNext: data.projectNumberNext ?? null,
  };
}

export async function saveCompanyProfile(profile: CompanyProfile): Promise<void> {
  const existing = await client.models.Company.get({ id: profile.id });
  const payload = {
    id: profile.id,
    companyId: profile.id,
    businessName: profile.businessName,
    tagline: profile.tagline,
    address: profile.address,
    phone: profile.phone,
    email: profile.email,
    logoKey: profile.logoKey ?? undefined,
    solutionTitle: profile.solutionTitle,
    solutionBullets: profile.solutionBullets,
    footerTagline: profile.footerTagline,
    footerServices: profile.footerServices,
    paymentMethodDefault: profile.paymentMethodDefault,
    paymentTermsDefault: profile.paymentTermsDefault,
    validityDaysDefault: profile.validityDaysDefault,
    // número inicial só pode ser gravado UMA vez — se já existe, ignora qualquer tentativa de mudar
    projectNumberStart: existing.data?.projectNumberStart ?? profile.projectNumberStart ?? undefined,
    projectNumberNext: existing.data?.projectNumberNext ?? profile.projectNumberStart ?? undefined,
  };
  if (existing.data) {
    await client.models.Company.update(payload);
  } else {
    await client.models.Company.create(payload);
  }
}

/** Reserva e retorna o próximo número de projeto da empresa, incrementando o contador. */
export async function nextProjectNumber(companyId: string): Promise<number> {
  const { data } = await client.models.Company.get({ id: companyId });
  const atual = data?.projectNumberNext ?? data?.projectNumberStart ?? 1;
  await client.models.Company.update({ id: companyId, projectNumberNext: atual + 1 });
  return atual;
}

export async function uploadLogo(companyId: string, file: File): Promise<string> {
  const key = `logos/${companyId}/logo-${Date.now()}`;
  await uploadData({ path: key, data: file }).result;
  return key;
}

export async function getLogoUrl(logoKey: string): Promise<string> {
  const { url } = await getUrl({ path: logoKey });
  return url.toString();
}
