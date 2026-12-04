import { salvar, ler } from "./cache.js";

const GEO = "https://geocoding-api.open-meteo.com/v1";
const PREVISAO = "https://api.open-meteo.com/v1/forecast";

const CODIGOS = {
  0: "Céu limpo", 1: "Quase limpo", 2: "Parcialmente nublado", 3: "Nublado",
  45: "Neblina", 48: "Neblina", 51: "Garoa fraca", 53: "Garoa", 55: "Garoa forte",
  61: "Chuva fraca", 63: "Chuva", 65: "Chuva forte",
  80: "Pancadas fracas", 81: "Pancadas", 82: "Pancadas fortes",
  95: "Trovoada", 96: "Trovoada com granizo", 99: "Trovoada com granizo"
};

// A2: converte o formato da API para o formato do app
function converterCidade(c) {
  return {
    id: c.id,
    nome: c.name,
    estado: c.admin1 || "",
    pais: c.country || "",
    lat: c.latitude,
    lon: c.longitude,
    populacao: c.population || 0
  };
}

function converterPrevisao(d) {
  return d.daily.time.map((dia, i) => ({
    dia,
    min: Math.round(d.daily.temperature_2m_min[i]),
    max: Math.round(d.daily.temperature_2m_max[i]),
    chuva: d.daily.precipitation_probability_max[i],
    descricao: CODIGOS[d.daily.weather_code[i]] || "Indefinido"
  }));
}

async function pegar(url) {
  if (!navigator.onLine) throw new Error("SEM_INTERNET");
  const resposta = await fetch(url);
  if (!resposta.ok) throw new Error("ERRO_API");
  return resposta.json();
}

// A4: tenta a API; se falhar, devolve o último dado guardado
async function comCache(chave, buscar) {
  try {
    const dados = await buscar();
    salvar(chave, dados);
    return { dados, doCache: false };
  } catch (erro) {
    const guardado = ler(chave);
    if (guardado) return { dados: guardado.dados, doCache: true, hora: guardado.hora };
    throw erro;
  }
}

export function buscarCidades(nome) {
  return comCache("busca:" + nome.toLowerCase(), async () => {
    const d = await pegar(`${GEO}/search?name=${encodeURIComponent(nome)}&count=10&language=pt`);
    return (d.results || []).map(converterCidade);
  });
}

export function buscarCidadePorId(id) {
  return comCache("cidade:" + id, async () => {
    const d = await pegar(`${GEO}/get?id=${id}&language=pt`);
    return converterCidade(d);
  });
}

export function buscarPrevisao(lat, lon) {
  return comCache(`previsao:${lat},${lon}`, async () => {
    const url = `${PREVISAO}?latitude=${lat}&longitude=${lon}` +
      `&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code` +
      `&timezone=auto`;
    return converterPrevisao(await pegar(url));
  });
}