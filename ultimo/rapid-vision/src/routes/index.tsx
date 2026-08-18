import { useEffect, useState, useCallback } from "react";
import { createRoute, useNavigate, Link } from "@tanstack/react-router";
import { Route as RootRoute } from "./root";
import { useAuthenticator } from "@aws-amplify/ui-react";
import { listProjects, createProject, deleteProject, getCompanyId, type ProjectSummary } from "@/lib/projects";
import { FolderOpen, Plus, Trash2, LogOut } from "lucide-react";

function ProjetosPage() {
  const navigate = useNavigate();
  const { signOut, user } = useAuthenticator((c) => [c.user]);
  const [projetos, setProjetos] = useState<ProjectSummary[] | null>(null);
  const [criando, setCriando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const recarregar = useCallback(() => {
    listProjects()
      .then(setProjetos)
      .catch((e) => setErro(String(e.message ?? e)));
  }, []);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  async function novoProjeto() {
    setCriando(true);
    setErro(null);
    try {
      const companyId = await getCompanyId();
      const nome = `Projeto ${new Date().toLocaleDateString("pt-BR")}`;
      const id = await createProject(nome, companyId);
      navigate({ to: "/projeto/$id", params: { id } });
    } catch (e) {
      setErro(String((e as Error).message ?? e));
    } finally {
      setCriando(false);
    }
  }

  async function apagar(id: string, e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm("Apagar este projeto? Não dá pra desfazer.")) return;
    await deleteProject(id);
    recarregar();
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between border-b border-border px-6 py-4">
        <h1 className="font-display text-xl font-bold">Meus projetos</h1>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Link to="/empresa" className="hover:text-foreground">
            Minha empresa
          </Link>
          <span>{user?.signInDetails?.loginId}</span>
          <button onClick={signOut} className="flex items-center gap-1 hover:text-foreground">
            <LogOut className="size-4" /> Sair
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-8">
        <button
          onClick={novoProjeto}
          disabled={criando}
          className="mb-6 flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
        >
          <Plus className="size-4" /> {criando ? "Criando..." : "Novo projeto"}
        </button>

        {erro && <p className="mb-4 text-sm text-destructive">{erro}</p>}

        {projetos === null ? (
          <p className="text-sm text-muted-foreground">Carregando...</p>
        ) : projetos.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhum projeto ainda — crie o primeiro acima.</p>
        ) : (
          <ul className="divide-y divide-border rounded-md border border-border">
            {projetos.map((p) => (
              <li key={p.id}>
                <a
                  href={`/projeto/${p.id}`}
                  onClick={(e) => {
                    // clique normal navega via router (SPA); ctrl/cmd+clique ou meio-clique
                    // abrem em nova aba pelo comportamento nativo do navegador — é assim que
                    // dá pra ter mais de um projeto aberto ao mesmo tempo.
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
                    e.preventDefault();
                    navigate({ to: "/projeto/$id", params: { id: p.id } });
                  }}
                  className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-muted"
                >
                  <span className="flex items-center gap-3">
                    <FolderOpen className="size-4 text-muted-foreground" />
                    <span>
                      <span className="font-medium">
                        {p.orderNumber ? `#${p.orderNumber} — ` : ""}
                        {p.name}
                      </span>
                      {p.clientName && <span className="ml-2 text-sm text-muted-foreground">{p.clientName}</span>}
                    </span>
                  </span>
                  <button onClick={(e) => apagar(p.id, e)} className="text-muted-foreground hover:text-destructive" title="Apagar">
                    <Trash2 className="size-4" />
                  </button>
                </a>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: "/",
  component: ProjetosPage,
});
