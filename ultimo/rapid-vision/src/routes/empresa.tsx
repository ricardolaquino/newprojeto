import { useEffect, useState, useCallback } from "react";
import { createRoute, Link } from "@tanstack/react-router";
import { Route as RootRoute } from "./root";
import { getCompanyId } from "@/lib/projects";
import { getCompanyProfile, saveCompanyProfile, uploadLogo, getLogoUrl, type CompanyProfile } from "@/lib/company";
import { ArrowLeft, Upload } from "lucide-react";

function EmpresaPage() {
  const [companyId, setCompanyId] = useState<string | null>(null);
  const [perfil, setPerfil] = useState<CompanyProfile | null>(null);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  useEffect(() => {
    getCompanyId()
      .then(async (id) => {
        setCompanyId(id);
        const p = await getCompanyProfile(id);
        setPerfil(p);
        if (p.logoKey) setLogoUrl(await getLogoUrl(p.logoKey));
      })
      .catch((e) => setErro(String(e.message ?? e)));
  }, []);

  const patch = useCallback((campo: keyof CompanyProfile, valor: unknown) => {
    setPerfil((p) => (p ? { ...p, [campo]: valor } : p));
  }, []);

  async function onLogoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !companyId) return;
    const key = await uploadLogo(companyId, file);
    patch("logoKey", key);
    setLogoUrl(await getLogoUrl(key));
  }

  async function salvar() {
    if (!perfil) return;
    setSalvando(true);
    setErro(null);
    setOk(false);
    try {
      await saveCompanyProfile(perfil);
      setOk(true);
    } catch (e) {
      setErro(String((e as Error).message ?? e));
    } finally {
      setSalvando(false);
    }
  }

  if (erro && !perfil) {
    return (
      <div className="flex h-screen items-center justify-center bg-background text-foreground">
        <p className="text-sm text-destructive">{erro}</p>
      </div>
    );
  }

  if (!perfil) {
    return (
      <div className="flex h-screen items-center justify-center bg-background text-foreground">
        <p className="text-sm text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  const numeroJaDefinido = perfil.projectNumberStart !== null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="flex items-center gap-2 border-b border-border px-6 py-4">
        <Link to="/" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Projetos
        </Link>
        <span className="text-muted-foreground">/</span>
        <h1 className="font-display text-lg font-bold">Minha empresa</h1>
      </header>

      <main className="mx-auto max-w-xl space-y-6 px-6 py-8">
        <p className="text-sm text-muted-foreground">
          Esses dados aparecem em todo orçamento que você gerar — preencha uma vez, edite aqui sempre que precisar.
        </p>

        <div className="space-y-1">
          <label className="text-xs font-medium text-muted-foreground">Logo</label>
          <div className="flex items-center gap-3">
            <div className="flex size-16 items-center justify-center overflow-hidden rounded-md border border-dashed border-border bg-muted">
              {logoUrl ? <img src={logoUrl} className="size-full object-contain" /> : <Upload className="size-5 text-muted-foreground" />}
            </div>
            <input type="file" accept="image/*" onChange={onLogoChange} className="text-sm" />
          </div>
        </div>

        <Campo label="Nome da empresa" value={perfil.businessName} onChange={(v) => patch("businessName", v)} />
        <Campo label="Slogan" value={perfil.tagline} onChange={(v) => patch("tagline", v)} />
        <Campo label="Endereço" value={perfil.address} onChange={(v) => patch("address", v)} />
        <Campo label="Telefone" value={perfil.phone} onChange={(v) => patch("phone", v)} />
        <Campo label="E-mail" value={perfil.email} onChange={(v) => patch("email", v)} />

        <div className="border-t border-border pt-4">
          <Campo label="Título do painel de vantagens" value={perfil.solutionTitle} onChange={(v) => patch("solutionTitle", v)} />
          <label className="mt-2 block text-xs font-medium text-muted-foreground">Itens do painel (um por linha)</label>
          <textarea
            className="mt-1 w-full rounded-md border border-border bg-transparent p-2 text-sm"
            rows={3}
            value={perfil.solutionBullets.join("\n")}
            onChange={(e) => patch("solutionBullets", e.target.value.split("\n"))}
          />
        </div>

        <div className="border-t border-border pt-4">
          <Campo label="Slogan do rodapé" value={perfil.footerTagline} onChange={(v) => patch("footerTagline", v)} />
          <Campo label="Lista de serviços do rodapé" value={perfil.footerServices} onChange={(v) => patch("footerServices", v)} />
        </div>

        <div className="border-t border-border pt-4">
          <Campo label="Forma de pagamento padrão" value={perfil.paymentMethodDefault} onChange={(v) => patch("paymentMethodDefault", v)} />
          <Campo label="Condições de pagamento padrão" value={perfil.paymentTermsDefault} onChange={(v) => patch("paymentTermsDefault", v)} />
          <label className="mt-2 block text-xs font-medium text-muted-foreground">Validade padrão do orçamento (dias)</label>
          <input
            type="number"
            min={1}
            className="mt-1 w-24 rounded-md border border-border bg-transparent p-2 text-sm"
            value={perfil.validityDaysDefault}
            onChange={(e) => patch("validityDaysDefault", parseInt(e.target.value, 10) || 1)}
          />
        </div>

        <div className="border-t border-border pt-4">
          <label className="block text-xs font-medium text-muted-foreground">Número inicial do projeto</label>
          {numeroJaDefinido ? (
            <p className="mt-1 text-sm">
              Já definido: <strong>{perfil.projectNumberStart}</strong>. Próximo projeto sairá como{" "}
              <strong>{perfil.projectNumberNext}</strong>. Não é possível mudar depois de definido — evita números
              inconsistentes pros seus clientes.
            </p>
          ) : (
            <>
              <input
                type="number"
                min={1}
                className="mt-1 w-32 rounded-md border border-border bg-transparent p-2 text-sm"
                placeholder="ex: 2002"
                value={perfil.projectNumberStart ?? ""}
                onChange={(e) => patch("projectNumberStart", e.target.value ? parseInt(e.target.value, 10) : null)}
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Define uma vez só — a partir daqui os próximos projetos seguem a sequência sozinhos.
              </p>
            </>
          )}
        </div>

        {erro && <p className="text-sm text-destructive">{erro}</p>}
        {ok && <p className="text-sm text-accent">Salvo.</p>}

        <button
          onClick={salvar}
          disabled={salvando}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
        >
          {salvando ? "Salvando..." : "Salvar"}
        </button>
      </main>
    </div>
  );
}

function Campo({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <input
        className="w-full rounded-md border border-border bg-transparent p-2 text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: "/empresa",
  component: EmpresaPage,
});
