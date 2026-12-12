# Requisitos: redesign gamificado

**Status:** aprovado em 2026-12-12 (portão 1 de 3)
**Branch:** `feat/redesign-gamificado`, criada a partir de `origin/main`
**Alterado por:** `logos-3d.md` (logos 3D no lugar dos cubos e quatro habilidades a mais)

## 1. Objetivo

Dar ao portfólio uma cara de jogo, com elementos 3D interativos, sem atrapalhar quem só quer avaliar o perfil.

**Público principal:** recrutadores e líderes técnicos, em visitas curtas.

**Critério central:** em menos de 30 segundos, sem interagir com nada, a pessoa vê nome, função, tempo de experiência e como entrar em contato.

## 2. Escopo

### Dentro
- Mesma estrutura de seções e mesma ordem: hero, sobre, projetos, contato.
- Identidade visual nova (cores, tipografia, cartões, botões), em claro e escuro, seguindo a preferência do sistema.
- Objetos 3D interativos, barra de progresso e conquistas.
- Página 404 com a identidade nova, sem 3D.
- Textos novos em en, pt e es.

### Fora
- Personagem controlável, física ou mundo explorável.
- Conteúdo novo sobre experiência ou projetos.
- Backend, contas, ranking ou sincronização entre aparelhos.
- Som.

## 3. Requisitos funcionais

### RF1. Base em HTML
- Todo o conteúdo está no HTML gerado no build e pode ser lido sem JavaScript e sem WebGL.
- Sem JavaScript, barra de progresso, conquistas e controles do 3D não aparecem.

### RF2. Objetos 3D
| Onde | Comportamento |
|---|---|
| Hero | Um objeto principal que acompanha o mouse ou o toque e pode ser arrastado e girado |
| Sobre | Um item 3D por tecnologia, que reage ao clique e mostra o nome |
| Projetos | Um objeto por cartão, que anima quando os detalhes são abertos |
| Contato | Uma recompensa visual ao chegar à seção |

- Arrastar um objeto no celular não pode impedir a rolagem vertical da página.
- Os nomes das tecnologias continuam disponíveis como texto.
- Os modelos são low-poly, gerados em código. Não há arquivos modelados à mão.

### RF3. Tema dos objetos
Três protótipos do mesmo hero, para escolha no portão 2:
- **Oficina do dev:** computador, servidor, celular, cubos de tecnologia.
- **Espacial:** planetas e satélites, tecnologias em órbita.
- **RPG:** tecnologias como itens, projetos como missões.

### RF4. Desligar o 3D
- Um botão visível desliga e religa o 3D. A escolha fica salva em `localStorage`.
- O 3D começa desligado quando: não há WebGL, `prefers-reduced-motion` está ativo ou a economia de dados está ligada.
- Se o contexto WebGL for perdido ou a taxa de quadros ficar muito baixa, o 3D é desligado sem quebrar a página.
- Com o 3D desligado, o espaço dos objetos não fica vazio nem desloca o layout.

### RF5. Progresso
- A barra mede quanto do site foi explorado, de 0 a 100%, com base nas conquistas obtidas.

### RF6. Conquistas
| # | Conquista | Condição |
|---|---|---|
| 1 | Primeiro contato | Interagir com o objeto do hero |
| 2 | Ficha do personagem | Ver a seção Sobre |
| 3 | Inventário | Clicar em 3 tecnologias |
| 4 | Missão aceita | Abrir os detalhes de um projeto |
| 5 | Segredo | Encontrar um elemento escondido (definido junto com o tema) |
| 6 | Chegada | Ver a seção de contato |

- Avisos discretos, que somem sozinhos, não cobrem botões nem roubam o foco, e são anunciados a leitores de tela.
- Progresso salvo em `localStorage`, com opção de zerar.
- Nenhum conteúdo fica bloqueado por conquista.
- Com o 3D desligado, as conquistas que dependem de objetos (1, 3 e 5) têm um equivalente em HTML, para que 100% continue possível.

### RF7. Idiomas
- As rotas `/`, `/pt` e `/es` e a lógica atual de preferência de idioma continuam iguais.
- O progresso é o mesmo nos três idiomas.

### RF8. Celular
- Experiência 3D simplificada: toque no lugar do mouse, câmera fixa ou guiada, menos objetos e efeitos.

## 4. Requisitos não funcionais

| # | Requisito | Meta |
|---|---|---|
| RNF1 | Lighthouse, performance, mobile | ≥ 90 |
| RNF2 | JavaScript do 3D, comprimido | até cerca de 200 KB |
| RNF3 | Carregamento do 3D | só depois que o conteúdo aparece |
| RNF4 | Animação fora da tela ou em aba oculta | pausada |
| RNF5 | Acessibilidade | teclado, foco visível, contraste AA, alvos de 48px |
| RNF6 | SEO | manter metatags, canonical, hreflang, sitemap e `robots.txt` |
| RNF7 | Stack | Astro, Tailwind e Three.js puro, sem framework de UI |
| RNF8 | Hospedagem | site estático na Vercel |

## 5. Aceite

- `pnpm run check` e `pnpm run build` sem erros.
- Rotas `/`, `/pt`, `/es` e `/404` geradas.
- RNF1 e RNF2 medidos no preview da Vercel, com os números registrados.
- Testado em celular e desktop, em claro e escuro, com o 3D ligado e desligado.
- A produção só muda depois da aprovação da versão completa.

## 6. Processo

1. **Requisitos** (este documento).
2. **Design system e protótipos:** páginas navegáveis em links privados, mais `specs/design.md` com o design técnico. Inclui a escolha do tema.
3. **Tarefas:** `specs/tasks.md`. A implementação começa depois da aprovação.
