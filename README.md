# Clone Astrológico - Teste Astrológico Mistérios da Alma

Clone funcional completo do funil de quiz astrológico originalmente em `testeastrologico.misteriosdaalma.com`.

## Visão Geral

Este é um funil de vendas em formato de quiz astrológico que coleta dados do usuário (signo, data de nascimento, estado civil, desafio, gênero e nome) e apresenta uma "leitura personalizada" em áudio com slideshow de imagens, seguida de uma VSL (Video Sales Letter) para conversão.

## Estrutura do Funil

| Step | Arquivo | Descrição |
|------|---------|-----------|
| 1 | `index.html` | Seleção do signo solar (12 opções) |
| 2 | `step2.html` | Seleção do dia de nascimento |
| 3 | `step3.html` | Seleção da década (1950-2010) |
| 4 | `step4.html` | Seleção do ano exato |
| 5 | `step5.html` | Estado civil (6 opções) |
| 6 | `step6.html` | Maior desafio atual (4 opções) |
| 7 | `step7.html` | Gênero (Feminino/Masculino) |
| 8 | `step8.html` | Input do primeiro nome |

Após o Step 8, o funil entra na fase de "leitura personalizada" com áudio + animação, seguida do CTA e VSL.

## Arquitetura de Arquivos

```
clone-astrologico/
├── index.html              # Step 1 (página principal com todo o quiz SPA)
├── step2.html - step8.html # Steps individuais (versões standalone)
├── styles.css              # CSS completo do funil
├── app.js                  # Lógica JS vanilla (quiz, áudio, animação)
├── manifest.json           # Mapa completo do funil
├── README.md               # Esta documentação
├── img/                    # Imagens dos signos, ícones, background
├── imgs/                   # Imagens do slideshow Parte 1
├── assets/imgs/            # Imagens do slideshow Parte 2
├── audio/
│   ├── p1/                 # 20 áudios personalizados (gênero × idade × civil)
│   └── p2/                 # 7 áudios por desafio
├── animations/
│   ├── p1/                 # 20 JSONs de timeline (Parte 1)
│   └── p2/                 # 7 JSONs de timeline (Parte 2)
└── captures/               # Arquivos originais capturados (referência)
```

## Como Funciona

### Versão SPA (Recomendada)

O arquivo `index.html` contém **todo o funil em uma única página** (Single Page Application). Todos os steps são divs que são mostrados/escondidos via JavaScript. Esta é a versão funcional completa.

Para usar, basta abrir `index.html` em um servidor web local:

```bash
# Python
python3 -m http.server 8080

# Node.js
npx serve .

# PHP
php -S localhost:8080
```

### Versão Multi-Página

Os arquivos `step2.html` até `step8.html` são versões standalone de cada step para referência visual. Eles não têm a lógica de navegação completa entre si.

## Sistema de Áudio

### Parte 1 - Leitura Personalizada

O áudio é selecionado com base em 3 variáveis:

| Variável | Valores | Descrição |
|----------|---------|-----------|
| Gênero | `h` (homem), `m` (mulher) | Baseado na seleção do Step 7 |
| Idade | `20`, `30`, `40`, `50`, `60` | Faixa etária calculada pelo ano |
| Civil | `c` (comprometido), `s` (solteiro) | Baseado no Step 5 |

Padrão do arquivo: `audio/p1/{gênero}_{idade}_{civil}.mp3`

Exemplo: `audio/p1/m_30_s.mp3` = Mulher, 30 anos, solteira

### Parte 2 - Desafio

| Desafio | Arquivo |
|---------|---------|
| Felicidade | `audio/p2/felicidade.mp3` |
| Saúde | `audio/p2/saude.mp3` |
| Finanças | `audio/p2/dinheiro.mp3` |
| Amor + Casado + Homem | `audio/p2/h_casado.mp3` |
| Amor + Casada + Mulher | `audio/p2/m_casada.mp3` |
| Amor + Solteiro + Homem | `audio/p2/h_solteiro.mp3` |
| Amor + Solteira + Mulher | `audio/p2/m_solteira.mp3` |

## Sistema de Animação

Cada áudio tem um arquivo JSON correspondente em `animations/` que define a timeline do slideshow. O formato é:

```json
[
    {
        "frameName": "frame_id",
        "type": "image|title|form",
        "content": "caminho/da/imagem.png ou texto HTML",
        "efects": [
            { "type_animation": "fromTo", "time": 10 },
            { "type_animation": "to", "time": 15 }
        ]
    }
]
```

O campo `time` indica o segundo do áudio em que o frame aparece/desaparece.

## VSL (Video Sales Letter)

Após a leitura em áudio, o usuário vê um botão CTA "Quero fazer o Ritual Solar" que carrega o player ConverteAI/VTurb:

- **Player ID:** `691b1f7b381d9df3ecddd87f`
- **Account:** `0a246cdd-c6bd-48cb-b2bf-d2a8c03c2dd5`
- **M3U8:** `https://cdn.converteai.net/0a246cdd-c6bd-48cb-b2bf-d2a8c03c2dd5/691b1f1ca1e8509e85b2391a/main.m3u8`

## Personalização

Para adaptar o funil:

1. **Trocar signos/imagens:** Substitua os PNGs em `img/`
2. **Trocar áudios:** Substitua os MP3s em `audio/p1/` e `audio/p2/`
3. **Trocar VSL:** Altere o ID do player no `app.js` (função `showVSL`)
4. **Trocar cores:** Edite as variáveis CSS em `:root` no `styles.css`
5. **Trocar textos:** Edite diretamente no `index.html`

## Notas Técnicas

- **Sem trackers:** Facebook Pixel, GTM e outros rastreadores foram removidos
- **Sem proteções:** Anti-devtools e ofuscação foram removidos
- **Paths relativos:** Todos os caminhos usam `./` para funcionar em qualquer hosting
- **Responsivo:** Layout adapta-se a mobile (breakpoints em 768px e 480px)
- **Fonte:** Sora (Google Fonts) - carregada via CDN
- **Player VSL:** Requer internet para carregar o script ConverteAI

## Tecnologia Original

O funil original foi construído com:
- Vue.js 2 + Vue Router
- Webpack (code splitting por rota)
- Video.js para player de áudio
- GSAP para animações
- ConverteAI/VTurb para VSL
- Cloudflare (CDN + proteção)

Esta reconstrução usa HTML + CSS + JavaScript vanilla puro.
