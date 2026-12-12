# Graph Report - bryandbernhardt-site  (2026-12-12)

## Corpus Check
- 26 files · ~13,220 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 1, .ico 1, .webmanifest 1)

## Summary
- 208 nodes · 276 edges · 14 communities
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9f7886f0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- HomePage.astro
- Header.astro
- package.json
- scripts
- tsconfig.json
- world.ts
- ui.ts
- CLAUDE.md
- 3. Requisitos funcionais
- Bryan Dietrich Bernhardt — Full Stack Developer
- progress.ts
- createEngine
- Tarefas: redesign gamificado
- Design: redesign gamificado

## God Nodes (most connected - your core abstractions)
1. `createEngine()` - 11 edges
2. `workshop()` - 11 edges
3. `3. Requisitos funcionais` - 9 edges
4. `scripts` - 7 edges
5. `unlock()` - 7 edges
6. `mesh()` - 7 edges
7. `visit()` - 7 edges
8. `Requisitos: redesign gamificado` - 7 edges
9. `box()` - 6 edges
10. `group()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `createEngine()` --calls--> `envelope()`  [EXTRACTED]
  src/lib/three/engine.ts → src/lib/three/world.ts
- `createEngine()` --calls--> `techCube()`  [EXTRACTED]
  src/lib/three/engine.ts → src/lib/three/world.ts
- `createEngine()` --calls--> `workshop()`  [EXTRACTED]
  src/lib/three/engine.ts → src/lib/three/world.ts
- `View` --references--> `Animated`  [EXTRACTED]
  src/lib/three/engine.ts → src/lib/three/world.ts

## Import Cycles
- None detected.

## Communities (14 total, 0 thin omitted)

### Community 0 - "HomePage.astro"
Cohesion: 0.12
Nodes (11): alternateLinks, canonicalURL, imageURL, localeConfig, personSchema, siteURL, getLocaleByPath(), Locale (+3 more)

### Community 1 - "Header.astro"
Cohesion: 0.19
Nodes (12): handleViewportResize(), languageLabel, languageOptions, localePathMap, menuLabels, navItems, setupHeaderMenu(), closeMenu() (+4 more)

### Community 2 - "package.json"
Cohesion: 0.06
Nodes (32): allowScripts, esbuild, dependencies, astro, @astrojs/sitemap, @fontsource/atkinson-hyperlegible, @fontsource/chakra-petch, @fontsource/jetbrains-mono (+24 more)

### Community 3 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, astro, build, check, dev, preview, test

### Community 4 - "tsconfig.json"
Cohesion: 0.40
Nodes (4): astro/tsconfigs/strict, exclude, extends, include

### Community 5 - "world.ts"
Cohesion: 0.20
Nodes (22): three, View, animate(), Animated, box(), C, cylinder(), envelope() (+14 more)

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

### Community 10 - "progress.ts"
Cohesion: 0.24
Nodes (8): ref_node_assert, ref_node_test, Achievement, ACHIEVEMENTS, createProgress(), save(), unlock(), Store

### Community 11 - "createEngine"
Cohesion: 0.33
Nodes (5): createEngine(), draw(), frame(), schedule(), Hooks

### Community 12 - "Tarefas: redesign gamificado"
Cohesion: 0.29
Nodes (6): Fase 1: risco e base, Fase 2: jogo sem 3D, Fase 3: 3D, Fase 4: aceite, Ordem, Tarefas: redesign gamificado

### Community 13 - "Design: redesign gamificado"
Cohesion: 0.33
Nodes (5): 1. Identidade visual, 2. Arquitetura técnica, 3. Tema escolhido, 4. Medições locais (T11), Design: redesign gamificado

## Knowledge Gaps
- **105 isolated node(s):** `name`, `type`, `version`, `node`, `dev` (+100 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 123 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `three` connect `world.ts` to `package.json`?**
  _High betweenness centrality (0.188) - this node is a cross-community bridge._
- **Why does `unavailable()` connect `ui.ts` to `Header.astro`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **What connects `name`, `type`, `version` to the rest of the system?**
  _105 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `HomePage.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.12105263157894737 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.062388591800356503 - nodes in this community are weakly interconnected._
- **Should `CLAUDE.md` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `3. Requisitos funcionais` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._