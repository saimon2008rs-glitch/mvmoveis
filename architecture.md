# MV Móveis — Arquitetura e direção visual

## Produto e estrutura
Loja virtual de móveis com experiência de navegação de página única, em português brasileiro, otimizada para celular e desktop. Frontend em React + TypeScript com Vite, integrado ao roteamento Wouter existente. Catálogo demonstrativo em dados locais; pesquisa, categorias e sacola funcionam no cliente. Não há serviço de pagamento, estoque, conta ou atendimento conectado nesta versão.

## Direção visual
**Movimento:** editorial contemporâneo de interiores, com inspiração em catálogos de design independente e materiais naturais.

**Princípios:** dar protagonismo às fotografias e à materialidade; tornar preço e ação de compra fáceis de encontrar; usar espaços generosos sem perder densidade de catálogo; manter interações acessíveis e responsivas.

**Paleta:** fundo marfim quente e tons areia remetem à madeira e aos tecidos naturais; verde-floresta dá personalidade à marca; argila suave marca as ofertas sem parecer liquidação genérica; texto em grafite para boa leitura.

**Layout:** cabeçalho compacto e uma faixa editorial ampla, seguida por navegação de categorias e vitrine de produtos; cartões assimétricos leves contrastam com blocos de imagem de proporções variadas.

**Elementos de assinatura:** wordmark com monograma “MV” em moldura arredondada; etiqueta de coleção em tom argila; fotografia com cantos moderados e pequenos detalhes verdes.

**Interação e movimento:** feedback imediato em busca, filtros e sacola; transições curtas de opacidade e deslocamento; respeitar `prefers-reduced-motion`; sem animações que atrasem leitura ou compra.

**Tipografia:** DM Sans para interface e Manrope para títulos; hierarquia com títulos editoriais largos, descrições concisas e preços em peso forte.

**Essência:** móveis de desenho acolhedor para compor uma casa com personalidade. Personalidade: acolhedora, cuidadosa, contemporânea.

**Voz:** direta, convidativa e concreta. Exemplos: “Sua casa, do seu jeito.”; “Peças que fazem espaço para bons momentos.”

**Marca:** monograma MV em selo arredondado acompanhado por “mv móveis” em caixa baixa. Cor proprietária: verde-floresta `#234737`.

## Implementação
`client/src/pages/Home.tsx` contém a página e o estado local da vitrine; `client/src/index.css` define o sistema visual responsivo; `client/public/images/` guarda as fotografias locais da vitrine; `public/manus-routes.json` declara rotas fonte para o runtime. A infraestrutura de servidor e banco permanece desativada, pois não há requisito para recursos persistentes ou integrações nesta primeira entrega.
 O build `pnpm build:pages` gera em `docs/` um site estático com base `/mvmoveis/`, pronto para o GitHub Pages (origem `main`, pasta `/docs`). O HTML inicial inclui conteúdo público para indexação, canonical/OG, a meta tag de Search Console, além de `robots.txt` e `sitemap.xml`. O preview gerenciado do Manus mantém o build padrão e os seus paths de raiz.
