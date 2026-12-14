# Portfólio de Eric Mariano

Site em Next.js com versões em português e inglês. Os posts em `content/posts` são lidos durante o build. Para publicar um post novo, adicione o Markdown ao repositório e faça um novo deploy.

## Desenvolvimento e preview

Use Node.js 22.19 ou uma versão mais recente da linha 22.

```sh
npm ci
npm run dev
```

Para testar a exportação estática com o mesmo roteamento do Pages, gere `out/` e abra `http://localhost:8788`.

```sh
npm run build
npm start
```

O Pages lê os redirecionamentos e cabeçalhos de `public/_redirects` e `public/_headers`. O build inclui os arquivos WebP da galeria e do retrato e baixa as fontes usadas pelo site.

## Deploy no Cloudflare Pages

Antes de publicar este código em `main`, confira se a Vercel expõe as variáveis de sistema em **Settings → Environment Variables**. Com `VERCEL=1`, o build da Vercel continua usando o servidor Next.js com os redirecionamentos e cabeçalhos atuais durante a transição. [Variáveis de sistema da Vercel](https://vercel.com/docs/environment-variables/system-environment-variables)

1. Em **Workers & Pages**, crie um projeto **Pages** conectado a `EricMariano/homepage`.
2. Use a branch `main`, o preset **Next.js (Static HTML Export)**, o comando `npm run build`, a saída `out` e a imagem de build v3. Use a raiz do repositório como diretório de trabalho.
3. No endereço `*.pages.dev`, teste as homes e o blog nos dois idiomas, um post, `/md`, `/md/post`, `/robots.txt`, `/sitemap.xml`, os redirecionamentos e um 404. Ative **Web Analytics** em **Metrics** para coletar as métricas do Pages. [Deploy estático](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) · [Web Analytics](https://developers.cloudflare.com/pages/how-to/web-analytics/)

## DNS e Registro.br

1. Adicione `ericmariano.com.br` como zona na mesma conta Cloudflare do projeto Pages. Compare os registros importados com os do Registro.br. Copie eventuais registros de e-mail, verificações e subdomínios. Durante a troca de nameservers, mantenha os registros web apontados para a Vercel com proxy desativado (**DNS only**). Guarde esses valores para uma eventual volta à Vercel. [Preparar a zona](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/)
2. No Registro.br, abra o domínio e vá a **DNS → Alterar servidores DNS**. Informe os dois nameservers atribuídos à zona pela Cloudflare e salve. O Registro.br administra o DNSSEC dos seus próprios servidores automaticamente. Ao sair deles, ele remove a chave antiga e leva pelo menos duas horas para publicar a nova delegação. Aguarde o status **Active** na Cloudflare e confira se o site ainda responde pela Vercel. [Transição do DNS autoritativo](https://registro.br/tecnologia/caracteristicas-tecnicas/)
3. Em **Pages → Custom domains**, adicione `www.ericmariano.com.br` e `ericmariano.com.br`, um de cada vez. Confirme a substituição dos apontamentos web durante a associação e aguarde a ativação de cada domínio. O endereço canônico do conteúdo usa `www`. Teste HTTPS, `/en`, `/pt` e os links antigos nos dois hosts. [Domínios personalizados](https://developers.cloudflare.com/pages/configuration/custom-domains/)
4. Em **Cloudflare → DNS → Settings**, habilite o DNSSEC e cadastre o novo registro DS no Registro.br. Confira o status do DNSSEC na Cloudflare antes de encerrar a migração. Se precisar voltar à Vercel, restaure seus apontamentos web na zona Cloudflare. Mantenha o projeto Vercel disponível até validar os dois domínios. [Ativar DNSSEC](https://developers.cloudflare.com/dns/dnssec/)
