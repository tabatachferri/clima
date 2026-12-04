const CHAVE = "favoritos";

export function listar() {
  try { return JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { return []; }
}

export function ehFavorito(id) {
  return listar().some((c) => c.id === id);
}

// devolve true se salvou, false se removeu
export function alternar(cidade) {
  const lista = listar();
  const i = lista.findIndex((c) => c.id === cidade.id);
  if (i >= 0) lista.splice(i, 1); else lista.push(cidade);
  try { localStorage.setItem(CHAVE, JSON.stringify(lista)); } catch (e) { /* ignora */ }
  return i < 0;
}