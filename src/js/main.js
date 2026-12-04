import { createIcons, icons } from 'lucide';
import { mapaderotas } from './rotas/rotas.js'
import { navbar } from './navbar/navbar.js'
import '../css/clima.css'

const app = document.getElementById("app")
navbar(mapaderotas)

// #/detalhe/42 vira rota "#/detalhe" e parâmetro "42"
function lerRota() {
    const partes = (window.location.hash || '#/').replace(/^#\/?/, '').split('/')
    let param = partes[1]
    try { if (param) param = decodeURIComponent(param) } catch (e) { /* mantém como veio */ }
    return { chave: '#/' + (partes[0] || ''), param }
}

function renderizarPagina() {
    const { chave, param } = lerRota()
    const rota = mapaderotas.find(tela => tela.url === chave)
        || mapaderotas.find(tela => tela.url === '#/404')
    window.scrollTo(0, 0)
    rota.pagina(app, param)
}

window.addEventListener("hashchange", renderizarPagina)
renderizarPagina()
createIcons({ icons });