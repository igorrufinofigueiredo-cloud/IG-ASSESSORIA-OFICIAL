# Site oficial da IG Assessoria

Site institucional da IG Assessoria (duas frentes desde 14/dez/2026: sites e construção de marca), no ar em https://igassessoria.com.br pelo GitHub Pages deste repositório.

## Como ler este projeto sem gastar crédito

1. Ler `MAPA.md` primeiro. Ele diz em qual linha está cada seção, bloco de CSS e função de JS.
2. Abrir só as linhas indicadas (Read com offset e limit). Nunca abrir `index.html` inteiro: são uns 650 mil tokens.
3. Nunca ler as linhas listadas em "Linhas proibidas": são imagens, fontes, vídeos e bibliotecas embutidas.
4. Para achar algo fora do mapa, usar `grep -n` com um termo curto, nunca ler o arquivo para procurar.
5. Depois de editar, rodar o mapa de novo e subir o `MAPA.md` junto:
   `python3 ferramentas/mapa.py index.html contrato/index.html 404.html > MAPA.md`
6. Se a assinatura do arquivo no `MAPA.md` não bater com a do arquivo atual, rodar o mapa antes de qualquer leitura.

## Estrutura

- `index.html`: o site inteiro num arquivo só (texto, CSS, JS, imagens, fonte e vídeos embutidos)
- `contrato/index.html` e `contrato/privacidade.html`: contrato assinável e política de privacidade
- `cases/`: imagens dos cases (Folha & Verso, Prumo) em webp, com versão de 900 px. `cases/moenda/`: vídeo original do site da Moenda (moenda.mp4, sem recompressão) e capa.webp. `cases/pauta/` fica guardado no repositório, mas não aparece mais no site
- `404.html`, `robots.txt`, `sitemap.xml`, `CNAME` (domínio igassessoria.com.br)
- `ferramentas/mapa.py`: gera o `MAPA.md`

## Regras do projeto

- Visual editorial monocromático da IG; nada de travessão nem texto com cara de IA.
- Todos os botões são preto e branco, sólidos (preto em fundo claro, branco em fundo preto), com um reflexo de luz fino que passa de tempos em tempos (bloco ig-v12). Nada de verde nos botões e abrem o WhatsApp +55 83 9872-8515 com mensagem pronta. Desde 14/dez/2026 o botão do vídeo final também vai para o WhatsApp.
- Todos os títulos das dobras ficam à esquerda e entram da esquerda para a direita, no computador e no celular.
- Posicionamento (14/dez/2026): só duas frentes no site, Sites e Marcas. Episteme, Pauta, IG Intelligence e sistemas não aparecem no site (texto, metas, Schema, llms.txt). Os produtos continuam no ar nos endereços próprios e intactos nos repositórios. Nenhum preço publicado no site.
- Portfólio: Entrelinhas e Moenda (cases de site), Prumo e Folha & Verso (manuais) e Virtudes & Direção. A espiral das heros e o case Pauta saíram.
- Formulário em abas: Marca e Site. A mensagem leva a linha de origem (site e aba). Campo isca e tempo mínimo contra robôs.
- WhatsApp flutuante na lateral: verde, com a mesma luz que passa nos botões; do topo ao rodapé aparece, fica 9 s, some 4,5 s e volta; escondido com o aviso de privacidade ou o manual abertos.
- Dobra do portfólio (#cases, com a Moenda): fundo preto com o mesmo quadriculado do hero (linhas de 1px a cada 30px), em linhas brancas; só nessa dobra.
- O vídeo da Moenda é arquivo do próprio site (cases/moenda/), não embutido: só baixa e toca quando aparece na tela.
- Case Moenda (14/dez/2026): faixa branca de canto a canto com o site de verdade da Moenda (pasta moenda/, cópia do artefato "Moenda | Torra e café") dentro de um notebook e de um celular desenhados em CSS. As telas tocam gravações do site de verdade rolando (cases/moenda/tela-desktop.mp4 1440x900 e tela-celular.mp4 780x1688, ~38 s, sem som), só quando a faixa aparece. Não usar iframe: no ar o navegador bloqueou a moldura (ERR_BLOCKED_BY_CSP), por isso a CSP voltou a frame-src 'none'. Frase do Reels no título ("Um site de café / que chega antes do cheiro."). Pouco texto: selo, frase, uma linha, botão preto e link "Abrir o site da Moenda". A pasta moenda/ tem CSP própria, anti-moldura e noindex. Aberta sozinha (igassessoria.com.br/moenda/), mostra a pílula "Site demonstrativo criado pela IG Assessoria / Voltar para a IG" e todos os botões de contato vão para o WhatsApp da IG com "Vi o site da Moenda e quero um site assim". A pílula some no rodapé. A Moenda também tem os efeitos sempre ativos (mesmo com "reduzir movimento"), como o site da IG. As capas moenda/capa-desktop.webp e capa-celular.webp são o pôster dos vídeos. O vídeo do Reels fica guardado em cases/moenda/, fora da página.
- Case Entrelinhas (14/dez/2026): primeiro case de site, antes da Moenda, no mesmo formato (faixa branca, notebook e celular tocando cases/entrelinhas/tela-desktop.mp4 e tela-celular.mp4, frase "Um site de psicanálise / que acolhe antes da primeira sessão."). Site completo em entrelinhas/ (v8 do zip do Igor), com CSP própria, anti-moldura, noindex, efeitos sempre ativos, pílula de demonstração e botões indo para o WhatsApp da IG. Para regravar os vídeos: scripts de gravação por CDP (tela a tela, ~38 s), como foi feito com a Moenda.
- Favicon (14/dez/2026): logo IG real, preto sobre quadrado branco (favicon.svg, favicon.ico, favicon-32.png, apple-touch-icon.png na raiz).
- Abas do formulário (Marca e Site): a barra fica dividida em duas metades iguais, no computador e no celular.
- Copy no ângulo Espelho, com tom de desejo (quem lê se reconhece e quer). O título do topo não muda sem Igor pedir.
- O site não carrega nada de fora (fonte, imagem, biblioteca): tudo é embutido ou arquivo do próprio domínio.
- Editar só o trecho que muda. Não reescrever o arquivo inteiro.
- Antes de publicar: revisar alinhamento, sobreposição e textos no celular, e conferir formulário e botões de WhatsApp.
- Aviso de privacidade (cookies): botão Aceitar em branco; no celular, botões lado a lado; o WhatsApp lateral fica escondido enquanto o aviso está aberto.
- Publicar só quando Igor pedir.
- Contador de visitas (ig-contador, 14/dez/2026): só conta quem aceitou a medição e mostrou sinal humano (toque, clique, tecla, roda do mouse ou mouse se mexendo de verdade), com no mínimo 1,2 s na página. Robôs conhecidos (navigator.webdriver, navegador sem tela, user agent de robô, pré-visualização de link) não contam. Pendente: caixinha "Não sou um robô" da Cloudflare (Turnstile), que precisa da chave criada no painel da Cloudflare; ao entrar, liberar challenges.cloudflare.com na CSP (script-src e frame-src).
- Segurança (dez/2026): CSP por meta e anti-moldura (ig-antiquadro) em todas as páginas; no Episteme e no contrato a moldura só é liberada para o CRM (https://ig-assessoria-crm.netlify.app). Canal de relato em `.well-known/security.txt` (renovar o Expires antes de 01/12/2027). Nada de chave secreta no front: só a chave publicável do Supabase, segurada pelo RLS.
- Assinatura do Episteme (dez/2026): o nome Episteme não é mais texto; é a assinatura rúnica nórdica com o I em coluna grega, em degradê dourado (símbolo `#wm-episteme`, classe `.wm`, mesmo desenho no site e na ficha). Vale em todo lugar onde o nome aparece: cabeçalho e títulos da ficha, aba e aviso do formulário, botões "Ficha de Inscrição do Episteme" e pergunta do FAQ. Sobre fundo claro usa o dourado escuro. Única exceção: dentro de `<option>` de select, onde só cabe texto. No cabeçalho da ficha, a base da assinatura fica na mesma linha da base do G do logo IG.
- Ficha do Episteme (dez/2026): link próprio https://episteme.igassessoria.com.br/ (Worker ig-episteme na Cloudflare entrega o que está em /episteme/; editar sempre aqui, a ponte pega sozinha). Fundo grego (fundos/estatua*.webp e colunas em SVG), oferta no resultado com índice em arco, imagens dos módulos (fundos/m-*.webp), barras de preço em escala real e links da Kiwify do CRM. Todo dourado é o degradê da marca; texto em degradê só com a classe grad-ok (fora do navegador do Instagram, onde background-clip vira faixa).
- Página da VSL para psicólogos (15/dez/2026): `psicologos/` (igassessoria.com.br/psicologos/), noindex, CSP e anti-moldura próprias. Página longa, dobra por dobra (sem abas). Abre com uma capa em preto e branco (capa-abertura.webp, foto do olho na lente que Igor mandou) com o título "Seja visto(a)." e o selo "Para psicólogos"; depois o índice fixo no topo: 01 Vídeo, 02 Site (exemplo Entrelinhas, vídeos de cases/entrelinhas), 03 Segurança (LGPD e dado de saúde, cadeado, cookies, formulário protegido, anti-moldura, nenhuma senha no código), 04 Marca (três cartões de por que a marca importa: reconhecimento, confiança, valor; e o manual da Prumo inteiro, página por página sem corte, cases/prumo/01 a 09-d.webp) e 05 Convite (marca + site R$ 2.997, entrada R$ 397 + 10x R$ 260, 20 dias úteis, WhatsApp). Dobras Site, Marca e Convite sobre fundo branco quadriculado (linhas finas a cada 30px), com cards de vidro claros e o card da oferta em vidro escuro; botões no padrão do site (canto 12px, sem ícone, branco no escuro e preto no claro); o painel de etapas saiu e no fim fica o botão preto "Marcar a Primeira Conversa"; valor da oferta no degradê ouro com branco da marca (classe grad-ok, sólido no navegador do Instagram). Copy curta, direta e consultiva, arquétipo da sedução, ângulo "ser visto como você é". vsl-v6.mp4 é a versão 720p da VSL (narração com a voz Eduardo do ElevenLabs, 15/dez/2026; a marca IG falada como "Ígui") (o nome leva a versão para o celular não tocar o vídeo antigo guardado em cache; trocar o número a cada versão nova) (trilha: "Inspiring Cinematic Piano", Lexin_Music, Pixabay Content License, editada nos compassos: clímax nas camadas e de novo no convite); o projeto do vídeo está no zip VSL-IG-psicologos. Gerada a partir de corpo.html + build.py, com fontes embutidas (Archivo e Inter).
