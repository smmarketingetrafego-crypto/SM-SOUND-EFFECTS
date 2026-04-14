# ◈ WAVECRAFT — Landing Page

Landing page de venda de sound effects. Todo o conteúdo é controlado por um único arquivo de configuração.

## Estrutura do projeto

```
wavecraft/
├── index.html        # Estrutura HTML (não precisa editar)
├── config.js         # ✏️  EDITE AQUI — todo o conteúdo da página
├── css/
│   └── style.css     # Estilos (edite só se quiser customizar além do config)
└── js/
    └── main.js       # Lógica de renderização (não precisa editar)
```

## Como personalizar

Abra o arquivo `config.js` e edite as seções:

| Seção             | O que controla                              |
|-------------------|---------------------------------------------|
| `brand`           | Logo e tagline                              |
| `hero`            | Headline, descrição e botões                |
| `stats`           | Os três números da barra de estatísticas    |
| `categories`      | Pills de filtro dos sons                    |
| `sounds`          | Lista de sound effects de exemplo           |
| `pricing.plans`   | Planos, preços e features                   |
| `testimonials`    | Depoimentos dos clientes                    |
| `cta`             | Chamada final de ação                       |
| `footer`          | Texto e links do rodapé                     |
| `theme`           | Cores (accent, fundo, textos)               |

### Exemplo: mudar a cor de destaque

```js
theme: {
  accent: "#ff6b35",       // Laranja em vez de verde
  accentHover: "#ff8555",
  ...
}
```

### Exemplo: adicionar um som real

```js
sounds: [
  {
    name: "Click Suave",
    category: "Interface UI",
    duration: "0.3s",
    file: "assets/sounds/click-suave.mp3"  // caminho para o arquivo
  },
  ...
]
```

### Exemplo: adicionar link de compra real

```js
plans: [
  {
    name: "Pro",
    ctaLabel: "Comprar agora",
    ctaHref: "https://seu-checkout.com/pro"  // URL de pagamento
  }
]
```

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub
2. Faça upload de todos os arquivos
3. Vá em **Settings → Pages**
4. Em **Source**, selecione `main` branch e pasta `/ (root)`
5. Clique em **Save** — sua página estará em `https://seuusuario.github.io/wavecraft`

## Como rodar localmente

Abra `index.html` diretamente no navegador, ou use um servidor local:

```bash
# Com Python
python -m http.server 8000

# Com Node.js
npx serve .
```

Acesse `http://localhost:8000`
