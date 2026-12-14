# Ferramentas do projeto

Instalar tudo (depois de clonar): `npm install`

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor local com recarga automática |
| `npm run build` | Gera a versão final otimizada em `dist/` |
| `npm run preview` | Abre a versão final para conferência |
| `npm run format` | Organiza o código automaticamente |

## Bibliotecas instaladas
- **Vite**: servidor e build
- **Tailwind CSS**: estilização rápida e consistente
- **GSAP** (com ScrollTrigger e SplitText): animações profissionais, animações ao rolar a página e efeitos em textos
- **Motion**: microinterações e transições
- **Lenis**: rolagem suave
- **Three.js**: gráficos e efeitos 3D
- **Lottie**: animações vetoriais exportadas do After Effects ou do LottieFiles
- **Swiper**: carrosséis e sliders
- **Tabler Icons**, **Geist** e **DM Mono**: ícones e fontes, servidos localmente
- **Sharp** e **vite-plugin-image-optimizer**: compressão automática de imagens
- **Prettier**: formatação do código

## Site Taylor Imóveis (`taylor-imoveis/`)
- Ver localmente: `npm run dev` e abrir `http://localhost:5173/taylor-imoveis/`
- Conteúdo (imóveis, bairros, contatos, FAQ): `taylor-imoveis/src/data.js`
- Páginas: `index.html` (início), `imoveis.html` (lista com filtros), `imovel.html?id=…` (detalhe com galeria), `sobre.html`, `contato.html`, `anuncie.html`
- Visual: `taylor-imoveis/src/style.css` · Cabeçalho, rodapé e animações comuns: `src/layout.js` · Início: `src/main.js` · Lista: `src/imoveis.js` · Detalhe: `src/imovel.js` · Sobre/Contato/Anuncie: `src/pagina.js`
- Fotos e logo: `taylor-imoveis/img/` (baixados do site atual da Taylor); galerias em `img/galeria/`
- Os formulários abrem o WhatsApp da Taylor com a mensagem pronta; nenhum dado é guardado.
