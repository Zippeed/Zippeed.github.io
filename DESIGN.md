# P//SHADOW — direção visual

O site é um espaço pessoal com a forma de um dossiê da ARK em um terminal G.U.N. A referência visual é o mockup refinado com a apresentação de Zipped ao lado de Shadow, o emblema Black Arms em segundo plano e a barra `FILE #50-ARK`.

## Linguagem do site

- Preto `#050506`, superfícies quase pretas, vermelho `#ff3648` e dourado `#e3ba65` nos detalhes da energia Chaos. O modo Super Shadow muda a diagonal e as brasas para dourado.
- Share Tech Mono para texto; VT323 para títulos, marca e navegação. Fontes locais com suas licenças OFL.
- Avatar quadrado com canto chanfrado, marca Black Arms, navegação lateral e janela de arquivos. No Painel, a apresentação e o render de Shadow dividem a primeira tela. As esmeraldas vêm logo abaixo, seguidas por redes e setup.
- Conteúdo e vocabulário pessoal existentes continuam em `data.js`. Não adicionar slogans, títulos promocionais, estatísticas falsas ou descrições genéricas.
- Redes são canais com os ícones originais. Setup é uma lista de equipamento. Coleções são capas. Não transformar tudo em cartões de produto arredondados.
- Os botões de efeitos, música e fechamento da galeria fazem parte dos controles com área de toque mínima de 44 px. As brasas ficam no fundo do terminal, com densidade menor em telas compactas. O botão EFX desliga o movimento e a preferência por movimento reduzido deixa as brasas estáticas.
- Nenhum texto depende de animação de digitação para aparecer. O conteúdo deve estar disponível imediatamente.

## Critério para alterações futuras

Antes de trocar qualquer escolha estética, comparar com o terminal original. Perguntar se o novo componente pertence a esse universo ou se poderia ser colocado sem alteração em qualquer portfólio. Melhorar legibilidade, responsividade e comportamento sem normalizar a identidade.

## Pesquisa usada nesta revisão

- [Anthropic frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md): tipografia e composição ancoradas no assunto real; evitar soluções intercambiáveis.
- [Impeccable — catálogo de padrões genéricos](https://impeccable.style/slop/): grades de cartões idênticos, repetição de textos de apoio, títulos excessivos e uso automático de estilos. Foi consultado como referência; não foi instalado.
- [Neocities](https://neocities.org/about): espaço pessoal como expressão do autor.
- [Cameron's World](https://www.cameronsworld.net/): referência de autoria e exploração da web pessoal, sem copiar sua colagem ou navegação.

## Publicação

GitHub Pages configurado na raiz da branch `main` de `Zippeed/Zippeed.github.io`. `npm run verify` valida fonte, assets, traduções, testes e build antes do envio. Alterar `CACHE` em `sw.js` a cada atualização pública.
