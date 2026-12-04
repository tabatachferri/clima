export default {
  url: "#/404",
  label: "",
  icon: "circle-help",
  pagina(app) {
    app.innerHTML = `
      <div class="estado">
        <h1>Página não encontrada</h1>
        <p>Esse endereço não existe.</p>
        <a href="#/">Voltar ao início</a>
      </div>`;
  }
};