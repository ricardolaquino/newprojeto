import { useEffect, useState, useCallback } from "react";
import { createRoute, Link } from "@tanstack/react-router";
import { Route as RootRoute } from "./root";
import PlantaEditor, { type ProjectData } from "@/components/PlantaEditor";
import { loadProject, saveProject } from "@/lib/projects";
import { ArrowLeft } from "lucide-react";

type SaveStatus = "idle" | "saving" | "saved" | "error";

function ProjetoPage() {
  const { id } = Route.useParams();
  const [nome, setNome] = useState<string | null>(null);
  const [dados, setDados] = useState<ProjectData | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [status, setStatus] = useState<SaveStatus>("idle");

  useEffect(() => {
    let ativo = true;
    loadProject(id)
      .then((p) => {
        if (!ativo) return;
        if (!p) {
          setErro("Projeto não encontrado.");
          return;
        }
        setNome(p.name);
        setDados(p.data);
      })
      .catch((e) => ativo && setErro(String(e.message ?? e)));
    return () => {
      ativo = false;
    };
  }, [id]);

  const onSave = useCallback(
    async (data: ProjectData) => {
      setStatus("saving");
      try {
        await saveProject(id, data);
        setStatus("saved");
      } catch {
        setStatus("error");
      }
    },
    [id],
  );

  if (erro) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-3 bg-background text-foreground">
        <p className="text-sm text-destructive">{erro}</p>
        <Link to="/" className="text-sm text-accent underline">
          Voltar pros projetos
        </Link>
      </div>
    );
  }

  if (!dados) {
    return (
      <div className="flex h-screen items-center justify-center bg-background text-foreground">
        <p className="text-sm text-muted-foreground">Carregando projeto...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      <div className="flex items-center gap-2 border-b border-border px-3 py-1.5 text-sm">
        <Link to="/" className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-3.5" /> Projetos
        </Link>
        <span className="text-muted-foreground">/</span>
        <span className="font-medium">{nome}</span>
        <Link
          to="/projeto/$id/orcamento"
          params={{ id }}
          className="ml-auto rounded-sm border border-border px-2 py-1 text-xs font-medium hover:bg-muted"
        >
          Gerar orçamento
        </Link>
      </div>
      <div className="flex-1 overflow-hidden">
        <PlantaEditor initialData={dados} onSave={onSave} saveStatus={status} />
      </div>
    </div>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: "/projeto/$id",
  component: ProjetoPage,
});
