# Landing page do Starrp

Site estático (HTML, CSS e JS puros + Tailwind pelo CDN). Um script pequeno transforma o `.env` em
`config.js`, que é a configuração pública lida pelo navegador.

| Arquivo | O que é |
| --- | --- |
| `index.html` | a página |
| `privacidade.html` | Política de Privacidade (LGPD) |
| `404.html` | página de endereço não encontrado (GitHub Pages) |
| `styles.css` | estilos próprios |
| `main.js` | API de planos e leads, módulos, comparativo e formulário |
| `analytics.js` | Consent Mode v2, Google Tag Manager, GA4, Google Ads e eventos |
| `scripts/generate-config.mjs` | gera o `config.js` público a partir do `.env` |
| `assets/` | logos, símbolo da Cosmos e imagem de compartilhamento |
| `robots.txt`, `sitemap.xml` | descoberta e indexação pelo Google |

## Configurar e ver no computador

Copie `.env.example` para `.env` e gere a configuração local:

```powershell
Copy-Item .env.example .env
node scripts/generate-config.mjs
npx serve .
```

A chave pública usada em produção já está no `main.js`; o `.env` permite substituí-la localmente. Ela precisa
liberar exatamente a origem usada pela landing no **Admin → Chaves públicas (landing page)**. A página consulta
`https://rp-api.star.dev.br/api/v1/public/plans/`; se a API estiver indisponível, exibe os valores de referência.
O cadastro abre em `https://rp.star.dev.br/cadastro` e preserva plano, UTM, GCLID, WBRAID e GBRAID.

O formulário de demonstração envia `POST /api/v1/public/leads/` com a mesma chave. O navegador fornece o header
`Origin` automaticamente; por isso a origem local e a origem publicada precisam estar autorizadas na chave.
O envio inclui consentimento, código do plano, página, UTMs, identificadores de clique e o honeypot `website`.

Em produção, autorize `https://starrp.com.br`. Para `npx serve .`, autorize também a origem local exibida no terminal, normalmente
`http://localhost:3000`. Publique o backend com as rotas novas antes desta landing.

## Conteúdo da página

No topo de `main.js` ficam a chave pública, o WhatsApp, o fallback dos planos, `MODULES` e `FAQ`. Preços, limites
e módulos dos cards vêm da API. As perguntas também viram dados estruturados de FAQ.

## Google Analytics e Google Ads

Preencha no `.env` (local) ou nas **Variables** do ambiente `github-pages` no GitHub:

- `STARRP_GA4_ID`: ID do GA4, como `G-XXXXXXXXXX`;
- `STARRP_GTM_ID`: contêiner do Google Tag Manager, como `GTM-XXXXXXXX`;
- `STARRP_GOOGLE_ADS_ID`: ID da tag, como `AW-XXXXXXXXX`;
- `STARRP_GOOGLE_ADS_CONVERSION_LABEL`: label da conversão de lead pelo WhatsApp;

`STARRP_PUBLIC_API_TOKEN` é somente um override local opcional da chave pública incluída no `main.js` e não
precisa ser cadastrado no GitHub.

A medição usa Consent Mode v2 no modo básico e só carrega as tags depois do aceite. São emitidos `select_content` nos CTAs,
`begin_checkout` na escolha de plano e `generate_lead`/conversão Ads no envio válido do formulário.

O Google tag configura o linker entre `starrp.com.br` e `rp.star.dev.br` para preservar a sessão no cadastro. Para
completar o cross-domain, os dois domínios precisam usar o mesmo ID `G-` e também devem ser incluídos em **GA4 →
Administrador → Fluxos de dados → Configurar definições da tag → Configurar seus domínios**.

A inscrição é medida no app, não aqui: quando a pessoa aceitou os cookies, o link de cadastro recebe
`consent=granted` e a tela `/cadastro` do app carrega o GA4 e envia `sign_up` depois de criar a conta. Marque
`sign_up` como **evento principal** no GA4 (e importe no Google Ads, se usar). Não use conversão por URL: depois
do cadastro o app abre `/`, a mesma página de qualquer login.

## Endereço do site

O endereço canônico é `https://starrp.com.br/` em canonical, Open Graph, dados estruturados, robots e sitemap.
O arquivo `CNAME` mantém o domínio personalizado no GitHub Pages.

Depois de publicar, cadastre `https://starrp.com.br/sitemap.xml` no Google Search Console e solicite a indexação da
página inicial. No Cloudflare, mantenha o redirecionamento permanente de HTTP e `www` para `https://starrp.com.br/`.

## Publicar (GitHub Pages)

Em **Settings → Pages → Build and deployment**, escolha **Source: GitHub Actions**. Cadastre as Variables acima
no ambiente `github-pages`. Depois, publique com:

```powershell
.\publicar.ps1 "o que mudou"
```

O workflow gera `config.js` sem versionar os valores, coloca versão nova no CSS/JS para invalidar o cache e
atualiza a data do sitemap.
