# Alair Informática

Site institucional e portfólio da Alair Informática.

## Endereço oficial

https://alair-info.vercel.app

## Stack

- React 19
- TypeScript
- Vite 6
- Tailwind CSS 4
- Lucide React
- Vitest e Testing Library
- ESLint flat config

## Desenvolvimento

Requisitos: Node.js 22 e npm.

```bash
npm install
npm run dev
```

O servidor de desenvolvimento utiliza a porta `3000`.

## Comandos

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run preview
```

Dependências devem ser gerenciadas exclusivamente com npm. O repositório versiona `package-lock.json`; não use um segundo gerenciador de pacotes.

## Estrutura

- `src/components` — componentes de interface
- `src/data` — conteúdo estruturado do site
- `src/utils` — utilitários compartilhados
- `src/test` — configuração de testes
- `public` — arquivos públicos

## Fluxo de branches

`develop` é a branch de desenvolvimento e deve receber alterações e revisões. `main` representa o fluxo de produção. Mudanças devem ser preparadas na `develop` e submetidas à revisão por Pull Request antes de serem incorporadas à `main`; não há necessidade de merge local para trabalhar neste repositório.

## Deploy

O projeto é publicado na Vercel com o endereço oficial acima. Antes de publicar, execute lint, typecheck, testes e build, e valide a aplicação no ambiente de preview.
