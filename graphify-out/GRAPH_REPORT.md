# Graph Report - bryandbernhardt-site  (2026-12-12)

## Corpus Check
- 29 files · ~18,458 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 1, .ico 1, .webmanifest 1)

## Summary
- 225 nodes · 303 edges · 15 communities
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d52162e4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- HomePage.astro
- Header.astro
- package.json
- dependencies
- tsconfig.json
- world.ts
- ui.ts
- CLAUDE.md
- 3. Requisitos funcionais
- Bryan Dietrich Bernhardt — Full Stack Developer
- Spec: logos 3D das habilidades
- createEngine
- Tarefas: redesign gamificado
- Design: redesign gamificado
- BaseHead.astro

## God Nodes (most connected - your core abstractions)
1. `createEngine()` - 12 edges
2. `workshop()` - 10 edges
3. `3. Requisitos funcionais` - 9 edges
4. `scripts` - 7 edges
5. `unlock()` - 7 edges
6. `mesh()` - 7 edges
7. `techLogo()` - 7 edges
8. `visit()` - 7 edges
9. `Requisitos: redesign gamificado` - 7 edges
10. `box()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `4. Tarefas` --references--> `techLogo()`  [INFERRED]
  specs/logos-3d.md → src/lib/three/world.ts
- `Implementação` --references--> `techLogo()`  [INFERRED]
  specs/logos-3d.md → src/lib/three/world.ts
- `createEngine()` --indirect_call--> `envelope()`  [INFERRED]
  src/lib/three/engine.ts → src/lib/three/world.ts
- `createEngine()` --calls--> `paintLogo()`  [EXTRACTED]
  src/lib/three/engine.ts → src/lib/three/world.ts
- `createEngine()` --calls--> `techLogo()`  [EXTRACTED]
  src/lib/three/engine.ts → src/lib/three/world.ts

## Import Cycles
- None detected.

## Communities (15 total, 0 thin omitted)

### Community 0 - "HomePage.astro"
Cohesion: 0.10
Nodes (16): ref_node_assert, ref_node_test, Achievement, ACHIEVEMENTS, createProgress(), save(), unlock(), Store (+8 more)

### Community 1 - "Header.astro"
Cohesion: 0.19
Nodes (12): handleViewportResize(), languageLabel, languageOptions, localePathMap, menuLabels, navItems, setupHeaderMenu(), closeMenu() (+4 more)

### Community 2 - "package.json"
Cohesion: 0.07
Nodes (30): allowScripts, esbuild, devDependencies, @astrojs/check, @types/node, @types/three, typescript, engines (+22 more)

### Community 3 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, astro, @astrojs/sitemap, @fontsource/atkinson-hyperlegible, @fontsource/chakra-petch, @fontsource/jetbrains-mono, tailwindcss, @tailwindcss/vite (+1 more)

### Community 4 - "tsconfig.json"
Cohesion: 0.40
Nodes (4): astro/tsconfigs/strict, exclude, extends, include

### Community 5 - "world.ts"
Cohesion: 0.17
Nodes (25): three, HERO_LOGOS, HERO_LOGOS_SMALL, View, animate(), Animated, box(), C (+17 more)

### Community 6 - "ui.ts"
Cohesion: 0.16
Nodes (16): announce(), apply(), byId(), cards, Engine, label(), loadEngine(), onSeen() (+8 more)

### Community 7 - "CLAUDE.md"
Cohesion: 0.11
Nodes (17): 1. Leitura e consulta de código com Graphify, 2. Navegação estrutural, 3. Atualização do grafo, 4. Validação mínima antes de fechar tarefas, Comandos principais, Configuração recomendada, Deploy na Vercel, Documentação auxiliar (+9 more)

### Community 8 - "3. Requisitos funcionais"
Cohesion: 0.11
Nodes (17): 1. Objetivo, 2. Escopo, 3. Requisitos funcionais, 4. Requisitos não funcionais, 5. Aceite, 6. Processo, Dentro, Fora (+9 more)

### Community 9 - "Bryan Dietrich Bernhardt — Full Stack Developer"
Cohesion: 0.15
Nodes (12): 1. Performance (100), 2. Acessibilidade (100 - WCAG AAA), 3. Boas Práticas & Segurança (100), 4. SEO (100), 🧪 Auditoria de Qualidade, Bryan Dietrich Bernhardt — Full Stack Developer, 🚀 Comandos, ☁️ Deploy na Vercel (+4 more)

### Community 10 - "Spec: logos 3D das habilidades"
Cohesion: 0.22
Nodes (8): 1. Objetivo, 2. Requisitos, 3. Design, 4. Tarefas, 5. Medições, Fontes e cores, Implementação, Spec: logos 3D das habilidades

### Community 11 - "createEngine"
Cohesion: 0.33
Nodes (5): createEngine(), draw(), frame(), schedule(), Hooks

### Community 12 - "Tarefas: redesign gamificado"
Cohesion: 0.29
Nodes (6): Fase 1: risco e base, Fase 2: jogo sem 3D, Fase 3: 3D, Fase 4: aceite, Ordem, Tarefas: redesign gamificado

### Community 13 - "Design: redesign gamificado"
Cohesion: 0.33
Nodes (5): 1. Identidade visual, 2. Arquitetura técnica, 3. Tema escolhido, 4. Medições locais (T11), Design: redesign gamificado

### Community 14 - "BaseHead.astro"
Cohesion: 0.29
Nodes (6): alternateLinks, canonicalURL, imageURL, localeConfig, personSchema, siteURL

## Knowledge Gaps
- **112 isolated node(s):** `name`, `type`, `version`, `node`, `dev` (+107 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 129 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `three` connect `world.ts` to `package.json`?**
  _High betweenness centrality (0.189) - this node is a cross-community bridge._
- **Why does `unavailable()` connect `ui.ts` to `Header.astro`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Why does `techLogo()` connect `world.ts` to `Spec: logos 3D das habilidades`, `createEngine`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **What connects `name`, `type`, `version` to the rest of the system?**
  _112 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `HomePage.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.10344827586206896 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06653225806451613 - nodes in this community are weakly interconnected._
- **Should `CLAUDE.md` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._