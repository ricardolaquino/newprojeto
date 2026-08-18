import { useEffect, useMemo, useState, useCallback } from "react";
import { createRoute, Link } from "@tanstack/react-router";
import { Route as RootRoute } from "./root";
import { loadProject } from "@/lib/projects";
import { getCompanyId } from "@/lib/projects";
import { getCompanyProfile, getLogoUrl, type CompanyProfile } from "@/lib/company";
import { loadLatestQuote, saveQuote } from "@/lib/quotes";
import { baseQuoteItems, type QuoteItem } from "@/lib/quote";
import { searchCatalogo } from "@/lib/catalogo";
import { ArrowLeft, Search, Trash2 } from "lucide-react";

const fmtMoeda = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function OrcamentoPage() {
  const { id: projectId } = Route.useParams();
  const [companyId, setCompanyId] = useState<string | null>(null);
  const [perfil, setPerfil] = useState<CompanyProfile | null>(null);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [projeto, setProjeto] = useState<{ name: string; orderNumber: number | null } | null>(null);
  const [quoteId, setQuoteId] = useState<string | null>(null);
  const [itens, setItens] = useState<QuoteItem[]>([]);
  const [maoDeObra, setMaoDeObra] = useState(0);
  const [formaPagamento, setFormaPagamento] = useState("");
  const [condicoesPagamento, setCondicoesPagamento] = useState("");
  const [validadeDias, setValidadeDias] = useState(7);
  const [emissao, setEmissao] = useState(() => new Date().toISOString().slice(0, 10));
  const [busca, setBusca] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    let ativo = true;
    (async () => {
      try {
        const cid = await getCompanyId();
        const [p, proj, existente] = await Promise.all([getCompanyProfile(cid), loadProject(projectId), loadLatestQuote(projectId)]);
        if (!ativo) return;
        setCompanyId(cid);
        setPerfil(p);
        if (p.logoKey) setLogoUrl(await getLogoUrl(p.logoKey));
        if (!proj) {
          setErro("Projeto não encontrado.");
          return;
        }
        setProjeto({ name: proj.name, orderNumber: proj.orderNumber });
        if (existente) {
          setQuoteId(existente.id);
          setItens(existente.payload.items);
          setMaoDeObra(existente.payload.laborCost);
          setFormaPagamento(existente.payload.paymentMethod);
          setCondicoesPagamento(existente.payload.paymentTerms);
          setValidadeDias(existente.payload.validityDays);
          setEmissao(existente.payload.emittedAt);
        } else {
          setItens(baseQuoteItems(proj.data));
          setFormaPagamento(p.paymentMethodDefault);
          setCondicoesPagamento(p.paymentTermsDefault);
          setValidadeDias(p.validityDaysDefault);
        }
      } catch (e) {
        if (ativo) setErro(String((e as Error).message ?? e));
      } finally {
        if (ativo) setCarregando(false);
      }
    })();
    return () => {
      ativo = false;
    };
  }, [projectId]);

  const resultadosBusca = useMemo(() => searchCatalogo(busca), [busca]);
  const totalItens = itens.reduce((s, i) => s + i.qtd * i.preco, 0);
  const total = totalItens + maoDeObra;

  const dataValidade = useMemo(() => {
    const base = new Date(emissao + "T00:00:00");
    if (isNaN(base.getTime())) return "";
    base.setDate(base.getDate() + (validadeDias || 0));
    return base.toLocaleDateString("pt-BR");
  }, [emissao, validadeDias]);

  const atualizaItem = useCallback((id: string, campo: "desc" | "qtd" | "preco", valor: string | number) => {
    setItens((s) => s.map((i) => (i.id === id ? { ...i, [campo]: valor } : i)));
  }, []);

  const removeItem = useCallback((id: string) => {
    setItens((s) => s.filter((i) => i.id !== id));
  }, []);

  function adicionarDoCatalogo(nome: string) {
    setItens((s) => [...s, { id: `c${Date.now()}`, desc: nome, qtd: 1, preco: 0, origem: "catalogo" }]);
    setBusca("");
  }

  function adicionarAvulso() {
    setItens((s) => [...s, { id: `a${Date.now()}`, desc: "Novo material", qtd: 1, preco: 0, origem: "avulso" }]);
  }

  async function salvar() {
    if (!companyId) return;
    setSalvando(true);
    setErro(null);
    try {
      const novoId = await saveQuote(quoteId, projectId, companyId, {
        items: itens,
        laborCost: maoDeObra,
        paymentMethod: formaPagamento,
        paymentTerms: condicoesPagamento,
        validityDays: validadeDias,
        emittedAt: emissao,
      });
      setQuoteId(novoId);
    } catch (e) {
      setErro(String((e as Error).message ?? e));
    } finally {
      setSalvando(false);
    }
  }

  if (carregando) {
    return (
      <div className="flex h-screen items-center justify-center bg-background text-foreground">
        <p className="text-sm text-muted-foreground">Carregando orçamento...</p>
      </div>
    );
  }

  if (erro && !perfil) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-3 bg-background text-foreground">
        <p className="text-sm text-destructive">{erro}</p>
        <Link to="/projeto/$id" params={{ id: projectId }} className="text-sm text-accent underline">
          Voltar ao projeto
        </Link>
      </div>
    );
  }

  if (!perfil) return null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex items-center gap-2 border-b border-border px-3 py-1.5 text-sm">
        <Link to="/projeto/$id" params={{ id: projectId }} className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-3.5" /> Projeto
        </Link>
        <span className="text-muted-foreground">/</span>
        <span className="font-medium">Orçamento — {projeto?.name}</span>
        <div className="ml-auto flex items-center gap-2">
          {erro && <span className="text-xs text-destructive">{erro}</span>}
          <button
            onClick={salvar}
            disabled={salvando}
            className="rounded-sm border border-border px-3 py-1 text-xs font-medium hover:bg-muted disabled:opacity-60"
          >
            {salvando ? "Salvando..." : "Salvar orçamento"}
          </button>
        </div>
      </div>

      <main className="mx-auto max-w-3xl px-6 py-8">
        <div className="rounded-lg border border-border bg-card p-8">
          {/* cabeçalho — vem do cadastro da empresa, não editável aqui */}
          <div className="flex items-start justify-between gap-6 border-b border-border pb-5">
            <div className="flex gap-3">
              {logoUrl && <img src={logoUrl} className="size-14 shrink-0 rounded-md border border-border object-contain" />}
              <div>
                <div className="font-display text-lg font-bold">{perfil.businessName || "(defina em /empresa)"}</div>
                {perfil.tagline && <div className="mt-0.5 text-xs italic text-muted-foreground">{perfil.tagline}</div>}
                <div className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                  {perfil.address && <div>{perfil.address}</div>}
                  {(perfil.phone || perfil.email) && (
                    <div>
                      {perfil.phone}
                      {perfil.phone && perfil.email ? " · " : ""}
                      {perfil.email}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="shrink-0 text-right">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Proposta comercial</div>
              <div className="font-display text-xl font-bold">Orçamento</div>
              <div className="text-xs font-semibold text-accent">Nº {projeto?.orderNumber ?? "—"}</div>
              <div className="mt-1.5 space-y-1 text-[11px] text-muted-foreground">
                <div className="flex items-center justify-end gap-1">
                  Emitido em
                  <input type="date" value={emissao} onChange={(e) => setEmissao(e.target.value)} className="rounded-sm border border-border bg-transparent px-1 py-0.5 text-[11px]" />
                </div>
                <div className="flex items-center justify-end gap-1">
                  Válido por
                  <input
                    type="number"
                    min={1}
                    value={validadeDias}
                    onChange={(e) => setValidadeDias(parseInt(e.target.value, 10) || 1)}
                    className="w-10 rounded-sm border border-border bg-transparent px-1 py-0.5 text-center text-[11px]"
                  />
                  dias (até {dataValidade})
                </div>
              </div>
            </div>
          </div>

          {perfil.solutionBullets.length > 0 && (
            <div className="mt-5 rounded-md bg-muted p-4">
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-accent">{perfil.solutionTitle}</div>
              <ul className="list-disc space-y-1 pl-4 text-xs">
                {perfil.solutionBullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          )}

          {/* itens */}
          <table className="mt-6 w-full text-sm">
            <thead>
              <tr className="bg-primary text-left text-[10px] uppercase tracking-wide text-primary-foreground">
                <th className="px-2 py-2">Descrição</th>
                <th className="px-2 py-2 text-right">Qtd.</th>
                <th className="px-2 py-2 text-right">Preço unit.</th>
                <th className="px-2 py-2 text-right">Subtotal</th>
                <th className="w-6"></th>
              </tr>
            </thead>
            <tbody>
              {itens.map((item) => (
                <tr key={item.id} className="border-b border-border">
                  <td className="px-2 py-1.5">
                    <input
                      value={item.desc}
                      onChange={(e) => atualizaItem(item.id, "desc", e.target.value)}
                      className="w-full bg-transparent"
                    />
                  </td>
                  <td className="px-2 py-1.5">
                    <input
                      type="number"
                      value={item.qtd}
                      onChange={(e) => atualizaItem(item.id, "qtd", parseInt(e.target.value, 10) || 0)}
                      className="w-14 rounded-sm border border-border bg-transparent px-1 py-0.5 text-right"
                    />
                  </td>
                  <td className="px-2 py-1.5">
                    <input
                      type="number"
                      step="0.01"
                      value={item.preco || ""}
                      placeholder="0,00"
                      onChange={(e) => atualizaItem(item.id, "preco", parseFloat(e.target.value) || 0)}
                      className="w-24 rounded-sm border border-border bg-transparent px-1 py-0.5 text-right"
                    />
                  </td>
                  <td className="px-2 py-1.5 text-right">{fmtMoeda(item.qtd * item.preco)}</td>
                  <td className="px-1 text-center">
                    <button onClick={() => removeItem(item.id)} className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="size-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
              <tr>
                <td className="px-2 py-1.5 font-medium">Mão de obra / instalação</td>
                <td className="px-2 py-1.5 text-right text-muted-foreground">—</td>
                <td className="px-2 py-1.5">
                  <input
                    type="number"
                    step="0.01"
                    value={maoDeObra || ""}
                    placeholder="0,00"
                    onChange={(e) => setMaoDeObra(parseFloat(e.target.value) || 0)}
                    className="w-24 rounded-sm border border-accent bg-transparent px-1 py-0.5 text-right"
                  />
                </td>
                <td className="px-2 py-1.5 text-right font-medium">{fmtMoeda(maoDeObra)}</td>
                <td></td>
              </tr>
            </tbody>
          </table>

          {/* busca no catálogo + avulso */}
          <div className="mt-3 flex gap-2">
            <div className="relative flex-1">
              <div className="flex items-center gap-2 rounded-md border border-border px-2">
                <Search className="size-3.5 text-muted-foreground" />
                <input
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  placeholder="Buscar no catálogo (conector, fechadura, sensor, porteiro...)"
                  className="w-full bg-transparent py-1.5 text-xs outline-none"
                />
              </div>
              {busca && (
                <div className="absolute z-10 mt-1 max-h-60 w-full overflow-y-auto rounded-md border border-border bg-popover shadow-lg">
                  {Object.keys(resultadosBusca).length === 0 && (
                    <div className="px-3 py-2 text-xs text-muted-foreground">Nada encontrado — use "material avulso".</div>
                  )}
                  {Object.entries(resultadosBusca).map(([cat, lista]) => (
                    <div key={cat}>
                      <div className="bg-muted px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent">{cat}</div>
                      {lista.map((i) => (
                        <div
                          key={i.nome}
                          onClick={() => adicionarDoCatalogo(i.nome)}
                          className="cursor-pointer border-b border-border px-3 py-1.5 text-xs hover:bg-muted"
                        >
                          {i.nome}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <button onClick={adicionarAvulso} className="shrink-0 rounded-md border border-dashed border-accent px-3 py-1.5 text-xs font-medium text-accent hover:bg-muted">
              + Material avulso
            </button>
          </div>

          {/* total */}
          <div className="mt-5 flex items-center justify-between rounded-md bg-primary px-5 py-3 text-primary-foreground">
            <span className="text-[11px] font-semibold uppercase tracking-wide">Investimento total</span>
            <span className="font-display text-xl font-bold">{fmtMoeda(total)}</span>
          </div>

          {/* pagamento */}
          <div className="mt-5 grid grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wide text-accent">Forma de pagamento</label>
              <textarea
                value={formaPagamento}
                onChange={(e) => setFormaPagamento(e.target.value)}
                rows={2}
                className="mt-1 w-full rounded-md border border-border bg-transparent p-2 text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wide text-accent">Condições de pagamento</label>
              <textarea
                value={condicoesPagamento}
                onChange={(e) => setCondicoesPagamento(e.target.value)}
                rows={2}
                className="mt-1 w-full rounded-md border border-border bg-transparent p-2 text-xs"
              />
            </div>
          </div>

          {/* rodapé — vem do cadastro da empresa */}
          <div className="mt-6 border-t border-border pt-4 text-center text-[10px] text-muted-foreground">
            <strong className="text-foreground">{perfil.businessName}</strong> | {perfil.footerTagline}
            <br />
            {perfil.footerServices}
          </div>
        </div>
      </main>
    </div>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: "/projeto/$id/orcamento",
  component: OrcamentoPage,
});
