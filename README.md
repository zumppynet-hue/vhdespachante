# VH Despachante — Landing Page

Landing page da VH Despachante convertida para **HTML, CSS e JavaScript puro** (sem frameworks/build step), mantendo o mesmo layout, cores, imagens, textos e animações da versão original em React.

## Estrutura

```
vh-despachante-landing-page/
├── index.html          # Página única com todas as seções
├── css/
│   └── style.css       # Variáveis de marca, animações e utilitários
├── js/
│   └── script.js        # Conteúdo dinâmico, slider, contadores, scroll reveal
├── assets/              # Imagens (jpg) e logo (svg)
├── favicon.ico
└── robots.txt
```

## Como rodar localmente

Não é necessário instalar nada. Basta abrir `index.html` no navegador, ou rodar um servidor simples:

```bash
# Python
python3 -m http.server 8080

# Node (npx)
npx serve .
```

Depois acesse `http://localhost:8080`.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie estes arquivos (`git init`, `git add .`, `git commit`, `git push`).
2. Em **Settings → Pages**, selecione a branch (ex: `main`) e a pasta raiz (`/`).
3. O site ficará disponível em `https://<usuario>.github.io/<repositorio>/`.

## Observações técnicas

- O Tailwind CSS é carregado via CDN (`cdn.tailwindcss.com`) com a paleta de cores da marca configurada em `index.html`, preservando exatamente as mesmas classes/cores do projeto original.
- Os ícones usam a biblioteca **Lucide** (versão estática via CDN), equivalentes aos ícones `lucide-react` usados no projeto original.
- Todas as seções (Hero, Sobre, Serviços, Diferenciais, Processo, Dicas, Galeria, CTA, Contato, Rodapé) e o botão flutuante do WhatsApp foram mantidos com o mesmo conteúdo e comportamento.
- **Logo:** o arquivo `vh-logo.png` original não estava incluído no projeto (era referenciado a partir de um CDN externo da plataforma Lovable e não fazia parte do .zip). Foi criado um logo placeholder em `assets/vh-logo.svg` com as cores da marca — substitua por sua logo em PNG/SVG real, se desejar, apenas trocando o arquivo e mantendo o mesmo nome/caminho usado em `index.html`.
- Número de WhatsApp: `55 38 99969-6808`.
