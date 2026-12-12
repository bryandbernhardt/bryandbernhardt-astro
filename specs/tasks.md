# Tarefas: redesign gamificado

**Status:** aprovado em 2026-12-12 (portão 3 de 3)
**Referências:** `requirements.md`, `design.md`, `prototypes/index.html` (tema **Oficina**)

Cada tarefa termina com `pnpm run check` e `pnpm run build` sem erros e com `graphify update .`.

## Fase 1: risco e base

- [x] **T1. Medir o peso do Three.js** (RNF2)
  Instalar `three`, montar um módulo mínimo com o que a cena usa e medir o gzip no build.
  *Pronto quando:* o número está registrado em `design.md`. Acima de 200 KB, paro e apresento as opções.
- [x] **T2. Identidade visual** (design §1)
  Tokens em `global.css`, fontes servidas pelo projeto, botões, cartões e chips.
- [x] **T3. Aplicar a identidade** em Header, HomePage, Footer e 404 (RF7)
  *Pronto quando:* o site novo funciona sem 3D, em claro e escuro, nos três idiomas.

## Fase 2: jogo sem 3D

- [x] **T4. Progresso e conquistas** (RF5, RF6)
  `lib/game/progress.ts` com testes, barra no HUD, avisos, lista e botão de zerar.
  *Pronto quando:* dá para chegar a 100% sem WebGL.
- [x] **T5. Textos novos** em en, pt e es (RF7)

## Fase 3: 3D

- [x] **T6. Motor** (RF1, RF4, RNF3, RNF4)
  Renderer único, vistas, carregamento depois do conteúdo, pausa, fallbacks e botão de desligar.
- [x] **T7. Hero da Oficina** (RF2)
  Mesa, monitor, servidor, celular, cubos, arrasto e o segredo (caneca).
- [x] **T8. Inventário de tecnologias** (RF2)
  Um cubo por item de `stackHighlights`, reagindo ao clique.
- [x] **T9. Projetos e contato** (RF2)
  Caminhão (OK Automotive), celular com mapa (Minha Visita) e envelope.
- [x] **T10. Versão de celular** (RF8)

## Fase 4: aceite

- [x] **T11. Verificação** (RNF1, RNF5, RNF6)
  Teclado, leitor de tela, contraste, SEO, claro e escuro, 3D ligado e desligado.
- [ ] **T12. Preview na Vercel**
  Publicar a branch, medir Lighthouse e JS, registrar os números.
  *Depende de você:* teste no seu celular e aprovação antes de ir para a produção.
  *Situação em 2026-12-12:* branch publicada e preview gerado (https://bryandbernhardt-astro-o1lgwfjxz.vercel.app). O preview exige login na Vercel, então falta medir Lighthouse nele.

## Ordem

T1 → T2 → T3 → T4 → T5 → T6 → T7 → T8 → T9 → T10 → T11 → T12
