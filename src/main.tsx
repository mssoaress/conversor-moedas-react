// ============================================================
// main.tsx
// Ponto de entrada da aplicação React.
// Monta o componente <App> dentro do elemento #root do HTML.
// ============================================================

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Busca o elemento com id="root" no index.html
const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Elemento #root não encontrado no HTML.");
}

// React 18: cria a raiz com a nova API
ReactDOM.createRoot(rootElement).render(
  // StrictMode ativa verificações extras durante desenvolvimento
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
