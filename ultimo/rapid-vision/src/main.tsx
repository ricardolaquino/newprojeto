import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { Amplify } from "aws-amplify";
import outputs from "../amplify_outputs.json";
import { router } from "./router";
import "./styles.css";

// amplify_outputs.json é gerado automaticamente ao rodar `npx ampx sandbox`
// (dev) ou no deploy — não existe até você rodar isso pelo menos uma vez.
Amplify.configure(outputs);

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("Elemento #root não encontrado em index.html");

createRoot(rootEl).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
