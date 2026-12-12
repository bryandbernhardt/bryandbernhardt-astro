# Design: redesign gamificado

**Status:** aprovado em 2026-12-12 (portão 2 de 3), tema **Oficina**
**Requisitos:** `requirements.md`
**Protótipo:** `prototypes/index.html` (somente pt, três temas)

## 1. Identidade visual

Ficha de jogo: HUD fixo no topo, blocos com borda grossa e sombra sólida, botões que afundam ao clicar.

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `bg` | `#eef0fa` | `#0f1128` | fundo |
| `surface` | `#ffffff` | `#1a1d40` | cartões, HUD |
| `raised` | `#e2e5f6` | `#262a55` | chips, palcos 3D |
| `ink` | `#171a33` | `#eef0ff` | texto |
| `muted` | `#4a4f73` | `#b4b9e0` | texto secundário |
| `line` | `#171a33` | `#5b61a6` | bordas |
| `primary` | `#4534e0` | `#9a90ff` | ação principal |
| `on-primary` | `#ffffff` | `#10122b` | texto sobre `primary` |
| `xp` | `#ffb01f` | `#ffc247` | somente progresso e recompensas |
| `ok` | `#0c7c5a` | `#4fd6a8` | status disponível |
| `shadow` | `#171a33` | `#05061a` | sombra sólida |

- **Tipografia:** Chakra Petch (títulos, botões), Atkinson Hyperlegible (texto), JetBrains Mono (HUD, tecnologias). No site, as fontes são servidas pelo próprio projeto.
- **Forma:** borda de 2px, raio de 10 a 18px, sombra de 5 a 8px para baixo, alvos de 44px (controles) e 48px (ações).

## 2. Arquitetura técnica

| Parte | Responsabilidade |
|---|---|
| `src/styles/global.css` | tokens acima, via `@theme` do Tailwind |
| `src/lib/siteContent.ts` | textos novos em en, pt e es |
| `src/lib/game/progress.ts` | conquistas, progresso e `localStorage`; sem dependência de 3D |
| `src/lib/three/engine.ts` | um único renderer, vistas, pausa, fallback |
| `src/lib/three/world.ts` | modelos do tema escolhido |
| `src/components/` | HUD, palco do hero, inventário, cartões, avisos |

- **Um contexto WebGL:** cada objeto é renderizado em um canvas fora da tela e copiado para um canvas 2D no lugar. Evita o limite de contextos do navegador.
- **Só o visível anima:** `IntersectionObserver` por vista, pausa com a aba oculta, cerca de 30 quadros por segundo e densidade máxima de 1,5 no celular.
- **Carregamento:** `import()` dinâmico depois do conteúdo. Three.js vai no bundle do site, sem CDN.
- **Desligado:** o módulo 3D nem é baixado, e o espaço é ocupado por formas estáticas.
- **Peso medido (T1):** Three.js 0.187 com as classes que a cena usa: 544 KB minificado, **136 KB em gzip**, 112 KB em brotli. Dentro do limite de 200 KB (RNF2).

## 3. Tema escolhido

**Oficina:** mesa com monitor, servidor, celular e cubos de tecnologia. O segredo é a caneca. Os temas espacial e RPG ficam só no protótipo.

## 4. Medições locais (T11)

Lighthouse 12, mobile, `/pt`, servidor local:

| Cenário | Performance | LCP | TBT | CLS |
|---|---|---|---|---|
| Sem WebGL (3D não é baixado) | 99 | 1,7 s | 0 ms | 0,002 |
| WebGL por software (3D ativo) | 91 | 2,5 s | 250 ms | 0 |

Acessibilidade 100 e SEO 100. Contraste AA em claro e escuro (menor razão: 6,0). Falta medir no preview da Vercel.
