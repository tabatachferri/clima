export default {
  url: "#/",
  label: "Início",
  icon: "search",
  pagina(app) {
    app.innerHTML = `
      <section class="tela">
        <h1>Clima da Viagem</h1>
        <h2>Como estará o tempo na cidade para onde eu vou?</h2>
        <div class="busca">
          <input id="campo" type="search" placeholder="Digite a cidade" autocomplete="off">
          <button id="ir" class="botao">Buscar</button>
        </div>
        <p id="msg" class="aviso"></p>
      </section>`;
    const campo = app.querySelector("#campo");
    const msg = app.querySelector("#msg");
    const buscar = () => {
      const termo = campo.value.trim();
      if (termo.length < 2) { msg.textContent = "Digite pelo menos 2 letras."; return; }
      window.location.hash = "#/resultados/" + encodeURIComponent(termo);
    };
    app.querySelector("#ir").addEventListener("click", buscar);
    campo.addEventListener("keydown", (e) => { if (e.key === "Enter") buscar(); });
    campo.focus();
  }
};