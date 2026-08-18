import { createRouter } from "@tanstack/react-router";
import { Route as RootRoute } from "./routes/root";
import { Route as IndexRoute } from "./routes/index";
import { Route as ProjetoRoute } from "./routes/projeto.$id";
import { Route as OrcamentoRoute } from "./routes/projeto.$id.orcamento";
import { Route as EmpresaRoute } from "./routes/empresa";

const routeTree = RootRoute.addChildren([IndexRoute, ProjetoRoute, OrcamentoRoute, EmpresaRoute]);

export const router = createRouter({
  routeTree,
  defaultPreloadStaleTime: 0,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
