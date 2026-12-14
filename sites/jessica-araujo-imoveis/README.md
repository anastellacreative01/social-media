# Site — Jéssicca Araújo Imóveis

Novo site de página única para https://www.jessicaaraujoimoveis.com.br/ (CRECI 19.313, João Pessoa/PB).

- `index.html` — o site (HTML + CSS + JS, sem dependências além das fontes Google).
- `imoveis.js` — todos os 84 imóveis do site atual (Imoview, coletados em 14/12/2026), com descrição completa e todas as fotos. `nivel` marca super destaque / destaque. Para atualizar, troque esta lista.
- `assets/` — logo completo, símbolo, selo redondo (`selo.png`, e `selo-anel.png` + `selo-centro.png` para o anel que gira), foto da praia do Bessa e foto da Jéssicca. Coloque aqui `jessicca.jpg` (foto em retrato, mín. 900×1125 px) para ela aparecer no "Quem somos".

Contatos, formulário "Anuncie" e botões de interesse abrem o WhatsApp (83) 98901-2148 com a mensagem pronta — não há backend.
Fotos dos imóveis vêm direto do CDN do Imoview (`cdn.imoview.com.br`).

Para publicar: envie a pasta inteira para qualquer hospedagem estática (Hostinger, Netlify, Vercel, GitHub Pages).

Animações: entrada da abertura, zoom lento da praia, anel do selo girando, blocos surgindo ao rolar, números contando, menu que encolhe e pulso no WhatsApp. Tudo é desligado para quem pede "reduzir movimento" no sistema.

## Prévia e publicação

- Prévia para compartilhar (GitHub Pages, fora do Google): https://anastellacreative01.github.io/social-media/jessica-araujo-imoveis/
- Link direto para um imóvel: `?imovel=<código>`, ex.: `.../?imovel=146`.
- Para publicar no domínio oficial, envie todos os arquivos desta pasta (inclusive `.htaccess`) para a raiz da hospedagem e aponte o DNS de `www.jessicaaraujoimoveis.com.br` para ela.
  - Hostinger/cPanel (Apache): o `.htaccess` força HTTPS + www, redireciona os endereços antigos e liga compressão/cache.
  - Netlify/Cloudflare Pages: use `_redirects`. Vercel: use `vercel.json`.
- Depois de publicar: cadastre o site no Google Search Console e envie o `sitemap.xml`.
