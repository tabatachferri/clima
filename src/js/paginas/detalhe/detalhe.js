import { Share } from "@capacitor/share";
import { buscarCidadePorId, buscarPrevisao } from "../../servicos/api.js";
import { alternar, ehFavorito } from "../../servicos/favoritos.js";
import { carregando, erro, aviso, esc } from "../util.js";

function formatarDia(dia) {
  return new Date(dia + "T12:00:00").toLocaleDateString("pt-BR", {
    weekday: "short", day: "2-digit", month: "2-digit"
  });
}

// recurso nativo: Share (com saída se não estiver disponível ou for cancelado)
async function compartilhar(texto) {
  try {
    const { value } = await Share.canShare();
    if (value) {
      await Share.share({ title: "Clima da Viagem", text: texto, dialogTitle: "Compartilhar previsão" });
      return "";
    }
    await navigator.clipboard.writeText(texto);
    return "Compartilhamento indisponível: previsão copiada.";
  } catch (e) {
    if (e && /cancel/i.test(e.message || "")) return "Compartilhamento cancelado.";
    try {
      await navigator.clipboard.writeText(texto);
      return "Não foi possível compartilhar: previsão copiada.";
    } catch (e2) {
      return "Não foi possível compartilhar.";
    }
  }
}

const tela = {
  url: "#/detalhe",
  label: "",
  icon: "cloud-sun",
  async pagina(app, id) {
    const hash = window.location.hash;
    if (!/^\d+$/.test(id || "")) { window.location.hash = "#/404"; return; }
    carregando(app, "Carregando a previsão...");

    let cidadeResp, prevResp;
    try {
      cidadeResp = await buscarCidadePorId(id);
      prevResp = await buscarPrevisao(cidadeResp.dados.lat, cidadeResp.dados.lon);
    } catch (e) {
      if (window.location.hash !== hash) return;
      erro(app, e, () => tela.pagina(app, id));
      return;
    }
    if (window.location.hash !== hash) return;

    const cidade = cidadeResp.dados;
    const previsao = prevResp.dados;
    const origem = prevResp.doCache ? prevResp : cidadeResp;

    app.innerHTML = `
      <section class="tela">
        <h1>${esc(cidade.nome)}</h1>
        <p class="aviso">${esc([cidade.estado, cidade.pais].filter(Boolean).join(", "))}</p>
        ${aviso(origem)}
        <div class="acoes">
          <button id="fav" class="botao"></button>
          <button id="share" class="botao">Compartilhar</button>
        </div>
        <p id="msg" class="aviso"></p>
        <ul class="lista">
          ${previsao.map((d) => `
            <li class="dia">
              <strong>${formatarDia(d.dia)}</strong>
              <span>${esc(d.descricao)}</span>
              <span>${d.min}° / ${d.max}°</span>
              <span>Chuva: ${d.chuva ?? 0}%</span>
            </li>`).join("")}
        </ul>
        <a href="#/">Nova busca</a>
      </section>`;

    const botaoFav = app.querySelector("#fav");
    const msg = app.querySelector("#msg");
    const rotulo = () => {
      botaoFav.textContent = ehFavorito(cidade.id) ? "Remover dos favoritos" : "Salvar nos favoritos";
    };
    rotulo();
    botaoFav.addEventListener("click", () => { alternar(cidade); rotulo(); });

    app.querySelector("#share").addEventListener("click", async () => {
      const texto = `Previsão para ${cidade.nome}:\n` +
        previsao.slice(0, 3).map((d) =>
          `${formatarDia(d.dia)}: ${d.descricao}, ${d.min}°/${d.max}°, chuva ${d.chuva ?? 0}%`
        ).join("\n");
      msg.textContent = await compartilhar(texto);
    });
  }
};

export default tela;