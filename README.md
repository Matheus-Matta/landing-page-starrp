# Landing page do Starrp

Site estático (HTML, CSS e JS puros + Tailwind pelo CDN), sem build.

| Arquivo | O que é |
| --- | --- |
| `index.html` | a página |
| `privacidade.html` | Política de Privacidade (LGPD) |
| `404.html` | página de endereço não encontrado (GitHub Pages) |
| `styles.css` | estilos próprios (botões, cards, planos, seções) |
| `main.js` | planos, módulos, comparativo, dúvidas, animações, formulário e Analytics |
| `assets/` | logos do Starrp, símbolo da Cosmos e a imagem de compartilhamento (`og-image.png`) |
| `robots.txt`, `sitemap.xml` | para o Google achar as páginas |

## Ver no computador

Abra o `index.html` no navegador, ou: `npx serve .`

## O que se edita no `main.js`

No topo do arquivo:

- `CONFIG.whatsapp`: número de vendas (só dígitos, com DDI e DDD).
- `CONFIG.ga4`: ID do Google Analytics 4 (`G-XXXXXXX`). Vazio = sem medição e sem aviso de cookies.
  Preenchido = aparece o aviso e só mede quem aceitar.
- `PLANS`, `MODULES`, `COMPARE` e `FAQ`: preços, módulos, tabela comparativa e perguntas.
  As perguntas também viram o "FAQ" que o Google mostra na busca.

## Endereço do site

As páginas usam `https://matheus-matta.github.io/landing-page-starrp/` (no `index.html`, `privacidade.html`,
`404.html`, `robots.txt` e `sitemap.xml`). Mudou o nome do repositório ou ligou um domínio próprio?
Troque esse endereço em todos esses arquivos.

## Publicar (GitHub Pages)

Configuração (uma vez só): em **Settings → Pages → Build and deployment**, escolha **Source: GitHub Actions**.

Depois disso, cada push na `main` publica sozinho (`.github/workflows/pages.yml`). Para atualizar o site:

```powershell
.\publicar.ps1 "o que mudou"
```

O script salva as alterações, faz o commit e o push. Em 1 a 2 minutos o site está no ar.
Acompanhe em **Actions** no GitHub.

A cada publicação o workflow também:

- coloca uma versão nova no `styles.css` e no `main.js` (`?v=...`), para quem já visitou o site receber a versão nova
  em vez da guardada no cache do navegador;
- atualiza a data do `sitemap.xml`, para o Google saber que a página mudou.
