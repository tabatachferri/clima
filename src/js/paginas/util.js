import { formatarHora } from "../servicos/cache.js";

export function esc(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

export function carregando(app, mensagem = "Carregando...") {
  app.innerHTML = `<div class="estado"><p>${esc(mensagem)}</p></div>`;
}

export function vazio(app, mensagem) {
  app.innerHTML = `<div class="estado"><p>${esc(mensagem)}</p><a href="#/">Nova busca</a></div>`;
}

export function erro(app, e, tentarDeNovo) {
  const semInternet = (e && e.message === "SEM_INTERNET") || e instanceof TypeError;
  const mensagem = semInternet
    ? "Sem internet e nenhum dado guardado para mostrar."
    : "Não foi possível carregar os dados.";
  app.innerHTML = `<div class="estado"><p>${mensagem}</p><button id="tentar" class="botao">Tentar de novo</button></div>`;
  app.querySelector("#tentar").addEventListener("click", tentarDeNovo);
}

export function aviso(resposta) {
  return resposta.doCache
    ? `<p class="aviso">Sem conexão: dados de ${formatarHora(resposta.hora)}</p>`
    : "";
}