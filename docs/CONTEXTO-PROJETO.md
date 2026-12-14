# CECF: contexto completo do projeto do site

Documento de passagem. Reúne tudo o que foi levantado, decidido e produzido até dezembro de 2026, para quem continuar o projeto (pessoa ou Claude) partir daqui sem refazer nada.

## 1. O cliente

- **Nome:** Centro Educacional Corrêa de Freitas (CECF). No Instagram aparece "Corrêa", com acento. Grafias como "Correia" ou "Correa" estão erradas.
- **Slogan:** "De mãos dadas com o futuro!"
- **Frase dos posts:** "O futuro do seu filho começa aqui!", escrita em arco sobre uma pincelada que vai do laranja ao verde.
- **Bio do Instagram:** "Transformando vidas pela educação" / "Escola & Família caminhando juntas"
- **Instagram:** [@correadefreitas.oficial](https://www.instagram.com/correadefreitas.oficial/), com cerca de 1.260 seguidores em out/2026
- **Endereço:** Rua Nero, Lote 04, Quadra 27, Jardim Gláucia, Belford Roxo – RJ, CEP 26195-150 (CEP do perfil da escola no Google Maps)
- **Google Maps:** a escola tem perfil próprio (place_id `ChIJ0dGqIWRlmQARMeiB3-AcMJQ`, coordenadas -22.7577683, -43.3537248). O site usa esse perfil no mapa e no link "Como chegar".
- **WhatsApp:** (21) 99873-1192, que aparece nos posts. Link curto da bio: wa.me/message/SJH64M3XJRMSL1
- **Telefone fixo:** (21) 2786-2808. Veio do site Melhor Escola e também está no perfil do Google Maps, mas **precisa ser confirmado** com a escola.
- **Horário de visitas:** 9h às 11h e 14h às 16h. Os posts não dizem quais dias da semana. O perfil do Google Maps mostra a escola aberta de segunda a sexta.
- **Momento:** matrículas 2027 abertas, com campanha "Matrículas abertas" e sorteio de 2 kits de livro para quem matriculasse até 10/09.
- **Estrutura citada no Melhor Escola:** pátio coberto, parquinho, pátio descoberto, sala de professores, internet banda larga
- **Mensalidade (Melhor Escola, Fund. II):** R$ 320 cheia. Não está no site de propósito: o FAQ direciona para o WhatsApp.

## 2. Identidade visual

O Instagram só tem o logo em 150 px, então ele foi **recriado em vetor** (SVG) dentro do site. Elementos:

- **Ícone:** um aluno com capelo dentro de um círculo
- **Logotipo:** "Centro Educacional" pequeno em cima, "CORRÊA *de* FREITAS" embaixo, com o "de" manuscrito em laranja
- **Cores** (tiradas dos posts):

| Token no CSS | Hex | Uso |
|---|---|---|
| `--verde` | `#237A45` | cor principal, botões de WhatsApp |
| `--verde-escuro` | `#165231` | títulos |
| `--verde-noite` | `#0F3A23` | faixa de matrícula, rodapé |
| `--laranja` | `#EA7A2E` | destaque, botão "Agendar visita" |
| `--laranja-escuro` | `#C85F17` | texto laranja sobre fundo claro |
| `--menta` | `#EAF4EC` | fundos de seção |

- **Fontes (Google Fonts):** Lexend em todo o site, porque é legível, arredondada e pensada para leitura; Kalam no "de" do logo e na assinatura "De mãos dadas com o futuro!", imitando a letra manuscrita dos posts.

## 3. Benchmark (escolas do RJ)

| Escola | O que faz bem |
|---|---|
| [Escola Parque](https://www.escolaparque.g12.br/) | "Agende sua visita" como ação principal, repetida em várias seções; segmentos em cards; prova social (ENEM, selo UNESCO); feed do Instagram; endereço por unidade |
| [Colégio Santo Inácio](https://www.santoinacio-rio.com.br/) | Vídeo no topo; faixa de admissão 2027; atalhos para aluno e responsável; cards de cursos; notícias |
| [Colégio QI](https://www.colegioqi.com.br/) | "Agende uma visita" fixo no menu; história da escola; unidades; depoimentos de pais |
| [Pensi](https://www.pensi.com.br/) | Matrícula e pré-inscrição como ação principal; resultados; segmentos em cards com ícone; depoimentos; botão flutuante de WhatsApp |

**Padrões aproveitados:** visita como ação central, segmentos em cards, passo a passo da matrícula, perguntas frequentes e mapa.

**Diferencial do CECF:** quase nenhuma dessas escolas usa o WhatsApp como canal principal, e só o Pensi tem botão flutuante. Para uma escola de bairro em Belford Roxo, o WhatsApp é onde a conversa com as famílias acontece. Por isso ele ficou no centro do site.

## 4. O site

Uma página só, em HTML, CSS e JS puros, sem build. Fica na pasta `site/`, que é a única publicada pelo Netlify. Seções, na ordem:

1. **Topo:** selo "Matrículas 2027 abertas", título "O futuro do seu filho começa aqui.", botões "Agendar uma visita" e "Falar no WhatsApp", e o arco animado com o logo (recriação do post de boas-vindas)
2. **Faixa verde:** horário de visitas, endereço e WhatsApp
3. **A escola:** texto institucional e os três pilares dos posts (Educação que acolhe, Aprendizado que transforma, Valores para a vida toda), além de "Escola e família caminhando juntas"
4. **Ensino:** cards de Educação Infantil, Fundamental I (1º ao 5º) e Fundamental II (6º ao 9º), cada um com link de WhatsApp com mensagem pronta
5. **Estrutura:** pátio coberto, parquinho, pátio ao ar livre, internet
6. **Matrícula 2027:** três passos (falar com a secretaria, visitar, matricular)
7. **Agendar visita:** formulário (nome, criança, série, horário) que **monta a mensagem e abre o WhatsApp**. Não há backend; nada é enviado sem a pessoa confirmar no WhatsApp.
8. **Dúvidas frequentes:** 4 perguntas
9. **Contato:** dados, mapa do Google apontando para o perfil da escola e link "Como chegar" que abre a rota no Google Maps
10. **Instagram:** chamada para seguir
11. **Rodapé**

Além disso: botão flutuante de WhatsApp, menu mobile, dados estruturados schema.org (`School`, com CEP e coordenadas) para o Google, tags Open Graph com a imagem `og-image.png` (1200×630) para o link aparecer com imagem no WhatsApp, animação desligada para quem pede movimento reduzido. Foi testado em desktop e celular (390 px), sem rolagem lateral.

**Textos:** todos escritos a partir do que a escola publica. Nada de números, depoimentos ou fotos inventados.

## 5. Pendências com o cliente (antes de ir ao ar)

- [ ] **Segmentos:** confirmar quais etapas a escola oferece. O site assume Ed. Infantil, Fund. I e Fund. II, mas a única fonte externa cita só o Fund. II.
- [ ] **Logo oficial:** pedir em vetor (AI, PDF, SVG) ou PNG em alta para substituir a recriação.
- [ ] **Fotos reais:** fachada, salas, pátio, parquinho, eventos. É o que mais vai valorizar o site.
- [ ] **Depoimentos de pais**, com autorização, para uma seção de prova social.
- [ ] **Telefone fixo** (21) 2786-2808: confirmar se ainda funciona.
- [ ] **Dias de visita:** confirmar se é de segunda a sexta.
- [ ] **E-mail** da secretaria.
- [ ] **Domínio:** a escola tem ou quer registrar um (ex.: `correadefreitas.com.br`)?
- [ ] **Documentos da matrícula:** pegar a lista real para colocar no FAQ.

## 6. Próximos passos sugeridos

1. ~~Subir este repositório no GitHub da Virtù.~~ Feito: `virtuvito/CECF`.
2. ~~Criar o projeto no Netlify da Virtù.~~ Feito: projeto `correadefreitas` na conta contato@grupovirtu.com, publicado em https://correadefreitas.netlify.app. Falta ligar o projeto ao repositório no painel do Netlify (Project configuration → Build & deploy → Link repository) para cada push na `main` publicar sozinho. Até lá, o deploy é feito manualmente.
3. Resolver as pendências da seção 5 e trocar o logo recriado pelo oficial.
4. Com fotos, trocar o arco do topo por uma foto da escola ou combinar os dois, e criar uma galeria.
5. Com depoimentos, adicionar uma seção entre "Estrutura" e "Matrícula".
6. Conectar o domínio e ligar o HTTPS no Netlify. Ao trocar de endereço, atualizar as URLs absolutas no `<head>` do `site/index.html` (canonical, og:url, og:image) e no schema.

## 7. Histórico

- **08/10/2026:** levantamento no Instagram e no Melhor Escola, benchmark das quatro escolas, primeira versão do site e ajustes de celular. Prévia publicada em artifact no Claude. Um projeto `correa-de-freitas` foi criado no Netlify do time pessoal "Projetos freela", mas **nunca recebeu deploy**. Pode ser apagado ou ignorado depois que o projeto da Virtù estiver no ar.
- **26/10/2026:** decidido que o repositório vai para o GitHub profissional, e não para o pessoal.
- **14/12/2026:** pacote consolidado para migrar para a conta da Virtù. No mesmo dia, já no Claude da Virtù: site movido para `site/` (o Netlify publicava a raiz e deixava este documento acessível no ar), recuo dos cards de "A escola" corrigido no celular, mapa apontado para o perfil da escola no Google Maps com link "Como chegar", CEP adicionado, imagem de compartilhamento criada, link "Pular para o conteúdo" visível ao receber foco. Enviado para `virtuvito/CECF` e publicado no Netlify da Virtù.

## 8. Para continuar com o Claude

Anexe este repositório (ou o zip) numa conversa nova e use algo como:

> Este é o site do Centro Educacional Corrêa de Freitas, cliente da Virtù. Leia o `docs/CONTEXTO-PROJETO.md` antes de tudo: ali estão a identidade visual, o benchmark, as decisões e as pendências. Quero continuar a partir daqui: [o que você quer fazer].

### Fontes

- [Instagram @correadefreitas.oficial](https://www.instagram.com/correadefreitas.oficial/)
- [Melhor Escola: Centro Educacional Corrêa de Freitas](https://www.melhorescola.com.br/escola/33169292-centro-educacional-correa-de-freitas)
