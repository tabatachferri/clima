import { listar, alternar } from "../../servicos/favoritos.js";
import { esc } from "../util.js";

const tela = {
  url: "#/favoritos",
  label: "Favoritos",
  icon: "bookmark",
  pagina(app) {
    const lista = listar();
    if (lista.length === 0) {
      app.innerHTML = `<div class="estado"><p>Você ainda não salvou nenhuma cidade.</p><a href="#/">Buscar uma cidade</a></div>`;
      return;
    }
    app.innerHTML = `
      <section class="tela">
        <h1>Favoritos</h1>
        <ul class="lista">
          ${lista.map((c) => `
            <li class="dia">
              <a href="#/detalhe/${c.id}"><strong>${esc(c.nome)}</strong> ${esc(c.pais)}</a>
              <button class="botao" data-id="${c.id}">Remover</button>
            </li>`).join("")}
        </ul>
      </section>`;
    app.querySelectorAll("button[data-id]").forEach((b) => {
      b.addEventListener("click", () => {
        const cidade = lista.find((c) => c.id === Number(b.dataset.id));
        if (cidade) alternar(cidade);
        tela.pagina(app);
      });
    });
  }
};

export default tela;