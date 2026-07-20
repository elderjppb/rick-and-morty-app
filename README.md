# Rick and Morty App

Aplicação em React que consome a [Rick and Morty API](https://rickandmortyapi.com) para
explorar personagens, episódios e localizações da série, com uma lista de favoritos.

App online: https://rick-and-morty-app-eosin-xi.vercel.app

## Páginas

- **Personagens** — lista todos os personagens, com busca por nome, filtro por status
  (Todos / Vivo / Morto / Desconhecido), favoritar e paginação.
- **Episódios** — lista os episódios com filtro por temporada, paginação e a opção de ver
  os personagens de cada episódio.
- **Localizações** — lista os lugares com filtro por tipo e paginação.
- **Favoritos** — mostra os personagens que você favoritou. O contador fica no menu e a
  lista é salva no navegador.

## Tecnologias

- React + TypeScript
- Vite
- React Router
- Tailwind CSS

## Como rodar

```bash
npm install
npm run dev
```

O app abre em `http://localhost:5173`.

Para gerar a versão de produção:

```bash
npm run build
```

## Estrutura

```
src/
├── components/   # cards, navbar, filtros, paginação e estados de UI
├── context/      # contexto de favoritos (localStorage)
├── pages/        # as quatro páginas do app
├── services/     # chamadas à API
└── types/        # tipos da API
```
