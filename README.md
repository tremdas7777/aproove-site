# aproove · página inicial

Site institucional da aproove (gateway de pagamento). É HTML, CSS e JavaScript puros: não precisa instalar nada nem rodar build.

## Rodar no computador

```bash
python3 -m http.server 8230
```

Depois abra http://localhost:8230.

## Arquivos

| Arquivo | O que tem |
| --- | --- |
| `index.html` | Todas as seções: entrada com vídeo, faixa de destaques, recursos, app, prazos, checkout, API, prêmios, dúvidas, chamada final e rodapé |
| `style.css` | Visual (cores da marca, fonte Outfit, versão de celular) |
| `main.js` | Links dos botões, menu do celular, palavra digitada da entrada, vídeo e animações ao rolar |
| `assets/hero.mp4` | Vídeo de entrada (30 s, sem som, em loop) |
| `assets/hero-poster.jpg` | Imagem mostrada enquanto o vídeo carrega |
| `assets/logo-*.svg`, `assets/favicon.svg` | Logo e símbolo oficiais |
| `assets/premios/` | Fotos da pulseira e das placas de premiação |
| `assets/outfit.woff2` | Fonte da marca |

## O que falta ligar

- **Botões "Criar conta" e "Entrar":** por enquanto abrem um e-mail para contato@aproove.com.br. Para mandar ao painel, troque os endereços em `LINKS`, no começo do `main.js`.
- **Exemplo da API** (seção "API e webhooks"): usa `${APROOVE_API}/api/v1/charges`. Troque pelo endereço real da API, se quiser mostrar.
- **Seção Checkout:** está com o selo "Chegando", porque o checkout ainda não está no ar.

## Para juntar a outro projeto

- **Next.js ou React:** copie a pasta `assets/` para `public/`. O conteúdo de `index.html` vira a página inicial, `style.css` vai como CSS global e o código de `main.js` entra num `useEffect`.
- **Servidor estático:** basta servir a pasta como está.

O vídeo precisa de um servidor que aceite pedidos por partes (Range). Vercel, Netlify, Nginx e o Next aceitam.

## Empresa

APROOVE SERVICOS FINANCEIROS LTDA · CNPJ 70.869.067/0001-42 · contato@aproove.com.br
