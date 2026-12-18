# Spec: logos 3D das habilidades

**Status:** aprovado em 2026-12-12
**Branch:** `feat/redesign-gamificado`
**Protótipo:** `prototypes/logos.html`

## 1. Objetivo

Trocar as caixas com abreviações pelo logo de cada tecnologia, extrudado em 3D.

Esta spec altera `requirements.md`: substitui os cubos do RF2 e acrescenta conteúdo ao inventário (SQL Server, MySQL, PostgreSQL e Claude).

## 2. Requisitos

| # | Requisito |
|---|---|
| L1 | O inventário tem 14 itens, nesta ordem: .NET, Angular, Vue, TypeScript, Node.js, SQL Server, MySQL, PostgreSQL, Docker, Azure, Git, C#, GraphQL, Claude. Vale para en, pt e es |
| L2 | "SQL" sai do inventário e continua nas etiquetas dos projetos |
| L3 | Cada item mostra o logo com espessura, solto, com o nome em texto |
| L4 | No hero orbitam .NET, Angular, Vue, TypeScript, Node.js e Azure. No celular, .NET, Angular e Azure |
| L5 | Frente na cor oficial, sem alterar o formato. Cor clareada só onde some no modo escuro |
| L6 | Os logos balançam, sempre legíveis, e dão a volta completa no clique |
| L7 | Com o 3D desligado ou sem JavaScript, o inventário mostra o logo plano |
| L8 | Conquistas e progresso não mudam: 3 itens diferentes liberam "Inventário" |
| L9 | O JavaScript do 3D continua abaixo de 200 KB em gzip e a performance mobile em 90 ou mais |
| L10 | O mascote do Claude, em blocos laranja e com um braço que acena, fica sobre a mesa do computador, à esquerda do teclado |

## 3. Design

### Fontes e cores

| Logo | Arquivo | Cor | No escuro |
|---|---|---|---|
| .NET | Simple Icons | `#512BD4` | `#9B7BFF` |
| Angular | Simple Icons | `#0F0F11` | `#F1F2FF` |
| Vue | Simple Icons | `#4FC08D` | igual |
| TypeScript | Simple Icons | `#3178C6` | igual |
| Node.js | Simple Icons | `#5FA04E` | igual |
| SQL Server | Devicon | `#EE352C` | igual |
| MySQL | Simple Icons | `#4479A1` | `#6FA8D0` |
| PostgreSQL | Simple Icons | `#4169E1` | `#7C9BFF` |
| Docker | Devicon (baleia clássica) | `#019BC6` | igual |
| Azure | Devicon (plain) | `#0078D4` | igual |
| Git | Simple Icons | `#F03C2E` | igual |
| C# | Devicon | `#68217A` | `#C77BDB` |
| GraphQL | Simple Icons | `#E10098` | igual |
| Claude | Simple Icons | `#D97757` | igual |

Simple Icons 16.40.0 (CC0) e Devicon 2.17.0 (MIT). As marcas pertencem aos respectivos donos e são usadas só para identificar as tecnologias.

### Implementação

- `src/lib/logos.ts`: nome, `viewBox`, traçado e cores dos 14 logos, copiados para o projeto, sem dependência em tempo de execução.
- `HomePage.astro` gera o SVG plano de cada item no build. O motor lê o traçado desse SVG, sem duplicar os dados no JavaScript.
- `world.ts`: `techCube` vira `techLogo`, com `SVGLoader` e `ExtrudeGeometry` (espessura de 16% da largura).
- Frente e laterais usam `MeshBasicMaterial`: a frente mantém a cor exata e as laterais ficam um tom abaixo.
- A troca entre claro e escuro atualiza as cores sem recarregar.

## 4. Tarefas

- [x] **L-T1.** `logos.ts` com testes: 14 itens, um traçado válido cada, nomes iguais aos do inventário.
- [x] **L-T2.** Lista de habilidades nos três idiomas e SVG plano no inventário.
- [x] **L-T3.** `techLogo` no motor, inventário com balanço e volta no clique, troca de cores por tema.
- [x] **L-T4.** Órbita do hero, computador e celular.
- [x] **L-T6.** Mascote do Claude sobre a mesa (`claudeMascot` em `world.ts`).
- [x] **L-T5.** Verificação: testes, check, build, navegador (claro, escuro, 3D desligado, sem JavaScript), peso do JavaScript, Lighthouse e `graphify update .`.

## 5. Medições

Lighthouse 12, mobile, `/pt`, servidor local, WebGL por software:

| Momento | Performance | TBT |
|---|---|---|
| Logos extrudados todos no carregamento | 68 | 1,4 s |
| Uma extrusão por logo, 3 segmentos por curva, cenas montadas ao aparecer | 92 a 95 | 150 a 210 ms |

Sem WebGL: 98. Acessibilidade, boas práticas e SEO: 100. JavaScript do 3D: 154 KB em gzip.
