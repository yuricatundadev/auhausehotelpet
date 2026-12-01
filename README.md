# AuhAuse Hotel Pet | Landing page

Landing page de **hospedagem domiciliar para cães** em Salvador-BA (Bairro da Graça).
Site estático, feito com HTML, CSS e JavaScript puros, sem build e sem dependências de Node.

Site publicado em: https://auhausehotelpet.com.br/ (aguardando o cliente fechar o dominio)
temporariamente: https://stellar-lightgoldenrodyellow-sandpiper-13.hostingersite.com/

> Repositório privado. Contém fotos de clientes, usadas com autorização apenas para o site.

## Estrutura

Todos os arquivos ficam na raiz. Não há subpastas, para facilitar o upload na Hostinger.

```
index.html               Estrutura da página e dados estruturados (SEO)
style.css                Estilos (mobile-first, breakpoints em 768px e 1024px)
script.js                Comportamentos: menu, galeria, FAQ, formulário e links de contato
robots.txt               Regras de rastreamento para buscadores
sitemap.xml              Mapa do site para o Google
logo-auhause-transparente.png   Logo com fundo transparente
183072.jpg               Foto do hero
183081.jpg ... 183046.jpg       Fotos da galeria
```

## Configuração

Os dados de contato ficam em um só lugar: o bloco `CONFIG` no início de `script.js`.

```js
const CONFIG = {
  whatsapp: "5571993256192",   // DDI + DDD + número, só dígitos
  instagram: "https://www.instagram.com/auhausehotelpet",
};
```

Se `instagram` ficar vazio, os botões de Instagram são ocultados automaticamente.

## Visualizar localmente

Abra o `index.html` no navegador. Para as imagens aparecerem, os arquivos precisam estar na mesma pasta.

## Publicação (Hostinger)

1. Gere o pacote com todos os arquivos da raiz.
2. No hPanel, abra o Gerenciador de Arquivos e entre em `public_html`.
3. Envie os arquivos (ou o `.zip`, e extraia lá dentro).
4. Confirme que o HTTPS está ativo.

## Checklist de SEO

- [x] Título e descrição com termos locais (Salvador, Bairro da Graça)
- [x] Dados estruturados `LocalBusiness` e `FAQPage`
- [x] Open Graph e Twitter Card
- [x] `robots.txt` e `sitemap.xml`
- [x] Imagens comprimidas e com texto alternativo
- [ ] Perfil da Empresa no Google Business Profile
- [ ] Cadastro no Google Search Console e envio do sitemap
- [ ] Avaliações reais dos tutores no perfil do Google

## Pendências

- Confirmar com a AuhAuse a descrição de **Taxi Dog** e **Pet Sister**.
- Confirmar os rótulos dos depoimentos (nomes do tutor da Danda e do tutor do Apolo).
- Revisar os textos do FAQ, principalmente valores e prazos, antes de publicar.

## Créditos

Desenvolvimento: Yuri Catunda.
Todos os direitos reservados à AuhAuse Hotel Pet.
