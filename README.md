# AuhAuse Hotel Pet | Site

Site de **hospedagem domiciliar para cães** em Salvador-BA (bairro da Graça).
Site estático, feito com HTML, CSS e JavaScript puros, sem build e sem dependências.

Site publicado em: https://auhausehotelpet.com.br/ (aguardando o cliente fechar o domínio)
Temporariamente: https://stellar-lightgoldenrodyellow-sandpiper-13.hostingersite.com/

## Estrutura

Todos os arquivos ficam na raiz. Não há subpastas, para facilitar o upload na Hostinger.

```
index.html                          Home: hero com vídeo, linha do tempo da estadia, galeria, depoimentos, FAQ e formulário
hospedagem-para-caes-salvador.html  Página do serviço de hospedagem (requisitos e horários)
taxi-dog-salvador.html              Taxi Dog (aeroporto e viagens)
pet-care-pos-operatorio.html        Pet Care (medicação, curativos, pós-operatório)
acompanhamento-veterinario.html     Acompanhamento em consultas
pet-sister-salvador.html            Pet Sister (1 a 3 visitas por dia, 1 h cada)
politica-de-privacidade.html        Política de privacidade (LGPD)
404.html                            Página de erro
style.css                           Estilos e animações (mobile-first, respeita prefers-reduced-motion)
script.js                           Menu, motion na rolagem, lightbox, formulário para o WhatsApp e GA4 com consentimento
hero.mp4                            Vídeo do topo (13 s, sem áudio, montado com cortes dos vídeos da AuhAuse)
hero-poster.jpg                     Imagem exibida enquanto o vídeo carrega
logo-auhause-transparente.png       Logo
favicon.svg                         Ícone da aba
robots.txt / sitemap.xml            SEO
site.webmanifest                    Dados do site para celular
.htaccess                           HTTPS, domínio sem www, cache, compressão e 404
183xxx.jpg                          Fotos da galeria e das páginas de serviço
```

## Configuração

- **WhatsApp:** `5571993256192` (links com mensagem pronta em todas as páginas).
- **GA4:** `G-7TG8SGZDPZ`, carregado só depois que o visitante aceita os cookies.
  Eventos: `whatsapp_click`, `form_start`, `form_submit`, `cta_orcamento`, `gallery_open`, `instagram`, `google_maps`.
- **Google Perfil da Empresa:** https://maps.google.com/?cid=602754342693266464

## Motion

Sem bibliotecas. O título do topo entra palavra por palavra com um traço dourado desenhado em "Salvador", o vídeo entra com fade por cima da foto, a linha do tempo "A estadia na AuhAuse" é preenchida conforme a rolagem, a galeria tem parallax leve com lightbox e os depoimentos passam em carrossel. Com `prefers-reduced-motion` ativo, tudo fica estático.

## Publicação (Hostinger)

1. No hPanel, abra **Gerenciador de Arquivos → public_html**.
2. Envie todos os arquivos da raiz, substituindo os antigos.
3. Confira se o `.htaccess` foi enviado com o ponto na frente.
4. Em **Desempenho → CDN**, clique em **Limpar cache**.

## Checklist de SEO

- [x] Título e descrição com termos locais (Salvador, Graça) em cada página
- [x] Páginas próprias por serviço
- [x] Dados estruturados `LocalBusiness`, `Service`, `FAQPage` e `BreadcrumbList`
- [x] Open Graph e Twitter Card
- [x] `robots.txt` liberado e `sitemap.xml` com todas as páginas
- [x] Política de privacidade (LGPD) e aviso de cookies
- [x] Google Perfil da Empresa vinculado
- [ ] Cadastro no Google Search Console e envio do sitemap
- [ ] Avaliações reais dos tutores no perfil do Google
- [ ] Padronizar o nome: "AuhAuse Pet Hotel" (Google) e "AuhAuse Hotel Pet" (site)

## Créditos

Desenvolvimento: Yuri Catunda.
Todos os direitos reservados à AuhAuse Hotel Pet.
