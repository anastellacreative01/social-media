# Site — Jéssicca Araújo Imóveis

Novo site de página única para https://www.jessicaaraujoimoveis.com.br/ (CRECI 19.313, João Pessoa/PB).

- `index.html` — o site (HTML + CSS + JS, sem dependências além das fontes Google).
- `imoveis.js` — todos os 84 imóveis do site atual (Imoview, coletados em 14/12/2026), com descrição completa e todas as fotos. `nivel` marca super destaque / destaque. Para atualizar, troque esta lista.
- `assets/` — logo completo, símbolo, selo redondo (`selo.png`, e `selo-anel.png` + `selo-centro.png` para o anel que gira), foto da praia do Bessa e foto da Jéssicca. Coloque aqui `jessicca.jpg` (foto em retrato, mín. 900×1125 px) para ela aparecer no "Quem somos".

Contatos, formulário "Anuncie" e botões de interesse abrem o WhatsApp (83) 98901-2148 com a mensagem pronta. Na Netlify, o site também fala com o CRM Imoview (veja abaixo).
Fotos dos imóveis vêm direto do CDN do Imoview (`cdn.imoview.com.br`).

Animações: entrada da abertura, zoom lento da praia, anel do selo girando, blocos surgindo ao rolar, números contando, menu que encolhe e pulso no WhatsApp. Tudo é desligado para quem pede "reduzir movimento" no sistema.

## Prévia e publicação

- Prévia para compartilhar (GitHub Pages, fora do Google): https://anastellacreative01.github.io/social-media/jessica-araujo-imoveis/
- Link direto para um imóvel: `?imovel=<código>`, ex.: `.../?imovel=146`.
- Para publicar no domínio oficial, envie todos os arquivos desta pasta (inclusive `.htaccess`) para a raiz da hospedagem e aponte o DNS de `www.jessicaaraujoimoveis.com.br` para ela.
  - Hostinger/cPanel (Apache): o `.htaccess` força HTTPS + www, redireciona os endereços antigos e liga compressão/cache.
  - Netlify/Cloudflare Pages: use `_redirects`. Vercel: use `vercel.json`.
- Depois de publicar: cadastre o site no Google Search Console e envie o `sitemap.xml`.

## Hospedagem na Netlify + integração com o Imoview

O `netlify.toml` (na raiz do repositório) já diz à Netlify que o site está nesta pasta e onde estão as funções.

| Endereço | O que faz |
|---|---|
| `/api/imoveis` | Busca todos os imóveis disponíveis no Imoview (venda e aluguel) e os destaques. Fica em cache por 30 min: imóvel novo entra e vendido sai sozinho, sem publicar o site de novo. |
| `/api/imovel?codigo=146` | Descrição completa e fotos de um imóvel (cache de 1 h). |
| `/api/lead` | Recebe os formulários ("Prefere que a Jéssicca te ligue?" na janela do imóvel e "Anuncie seu imóvel") e cria o lead no Imoview. Tem proteção contra robôs. |

Se o Imoview não responder (ou na prévia do GitHub Pages, que não tem funções), o site usa a lista embutida em `imoveis.js` e o formulário de ligação fica escondido; o WhatsApp funciona sempre.

### Passo a passo

1. **Imoview** (feito pela imobiliária, no sistema dela): pedir/ativar o convênio de API e copiar a **chave**. Em *Detalhes do convênio → Acesso à documentação da API*, liberar acesso à documentação para conferirmos os campos do lead.
2. **Netlify**: criar conta em netlify.com → *Add new project → Import from GitHub* → escolher `anastellacreative01/social-media`. A pasta e o comando de build vêm do `netlify.toml`; não precisa mudar nada. Escolher o branch de produção.
3. **Variáveis** (*Project configuration → Environment variables*):
   - `IMOVIEW_CHAVE` — a chave do Imoview (marcar como secreta). **Nunca** coloque a chave no código.
   - `IMOVIEW_MIDIA` — opcional, nome da mídia/origem do lead no Imoview (padrão: `Site`).
   - `SITE_URL` — opcional, ex.: `https://www.novodominio.com.br`. Sem ela, usa o endereço que a Netlify der.
   Depois de salvar, fazer *Deploys → Trigger deploy*.
4. **Domínio**: registrar o domínio no Registro.br. Na Netlify, *Domain management → Add a domain*. No Registro.br, trocar os servidores DNS para os da Netlify (ou criar os registros que ela indicar). O HTTPS é automático.
5. **Conferir**: abrir `https://SEU-DOMINIO/api/imoveis` (deve listar os imóveis) e enviar um teste pelo formulário "Prefere que a Jéssicca te ligue?" — o lead deve aparecer no Imoview.
6. Cadastrar o domínio no Google Search Console e enviar o `sitemap.xml`.

Custos: o plano gratuito da Netlify (300 créditos/mês) cobre um site deste porte; cada publicação gasta 15 créditos, por isso os imóveis se atualizam pelas funções e não por novas publicações.

### Testes

```bash
node --test testes/funcoes.test.mjs
```
