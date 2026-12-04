import { ultimaAtualizacao, formatarHora } from "../../servicos/cache.js";

export default {
  url: "#/sobre",
  label: "Sobre",
  icon: "info",
  pagina(app) {
    const ts = ultimaAtualizacao();
    const quando = ts
      ? `${formatarHora(ts)} de ${new Date(ts).toLocaleDateString("pt-BR")}`
      : "ainda não houve busca";
    app.innerHTML = `
      <section class="tela">
        <h1>Sobre</h1>
        <p>Os dados de cidades e de previsão do tempo vêm da API aberta Open-Meteo.</p>
        <p>Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo.com</a></p>
        <p><a href="https://open-meteo.com/en/docs" target="_blank" rel="noopener">open-meteo.com/en/docs</a></p>
        <p>Última atualização dos dados: ${quando}</p>
      </section>`;
  }
};
