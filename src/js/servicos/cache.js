export function salvar(chave, dados) {
  try {
    localStorage.setItem("cache:" + chave, JSON.stringify({ dados, hora: Date.now() }));
  } catch (e) { /* sem espaço: ignora */ }
}

export function ler(chave) {
  try {
    const bruto = localStorage.getItem("cache:" + chave);
    return bruto ? JSON.parse(bruto) : null;
  } catch (e) { return null; }
}

export function formatarHora(ts) {
  const d = new Date(ts);
  const h = String(d.getHours()).padStart(2, "0");
  const m = String(d.getMinutes()).padStart(2, "0");
  return `${h}h${m}`;
}

export function ultimaAtualizacao() {
  let maior = 0;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith("cache:")) {
        const v = JSON.parse(localStorage.getItem(k));
        if (v && v.hora > maior) maior = v.hora;
      }
    }
  } catch (e) { /* ignora */ }
  return maior || null;
}
