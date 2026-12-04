import { buscarCidades } from "../../servicos/api.js";
import { carregando, vazio, erro, aviso, esc } from "../util.js";

function itemHtml(c) {
  const local = esc([c.estado, c.pais].filter(Boolean).join(", "));
  return '<li><a class="item" href="#/detalhe/' + c.id + '">' +
    "<strong>" + esc(c.nome) + "</strong>" +
    "<span>" + local + "</span>" +
    "</a></li>";
}

function ordenar(cidades, criterio) {
  const copia = [...cidades];
  if (criterio === "nome") {
    return copia.sort((a, b) => a.nome.localeCompare(b.nome));
  }
  return copia.sort((a, b) => b.populacao - a.populacao);
}

const tela = {
  url: "#/resultados",
  label: "",
  icon: "list",
  async pagina(app, termo) {
    const hash = window.location.hash;
    if (!termo) {
      window.location.hash = "#/";
      return;
    }
    carregando(app, "Buscando cidades...");

    let resposta;
    try {
      resposta = await buscarCidades(termo);
    } catch (e) {
      if (window.location.hash !== hash) return;
      erro(app, e, () => tela.pagina(app, termo));
      return;
    }
    if (window.location.hash !== hash) return;

    const cidades = resposta.dados;
    if (cidades.length === 0) {
      vazio(app, "Nenhuma cidade encontrada para " + termo + ".");
      return;
    }

    // critério feito no app: ordenar por habitantes ou por nome
    const desenhar = (criterio) => {
      const lista = ordenar(cidades, criterio).map(itemHtml).join("");
      app.innerHTML =
        '<section class="tela">' +
        "<h1>Resultados para " + esc(termo) + "</h1>" +
        aviso(resposta) +
        '<label class="ordem">Ordenar por ' +
        '<select id="ordem">' +
        '<option value="populacao"' + (criterio === "populacao" ? " selected" : "") + ">Mais habitantes</option>" +
        '<option value="nome"' + (criterio === "nome" ? " selected" : "") + ">Nome</option>" +
        "</select></label>" +
        '<ul class="lista">' + lista + "</ul>" +
        '<a href="#/">Nova busca</a>' +
        "</section>";
      app.querySelector("#ordem").addEventListener("change", (e) => desenhar(e.target.value));
    };
    desenhar("populacao");
  }
};

export default tela;