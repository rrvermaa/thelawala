# UI (Next.js, App Router)

```bash
npm install
npm run dev      # http://localhost:3000
```

`/api` requests are rewritten to the backend on http://127.0.0.1:8000. Set `API_URL` to change it;
it is read at build time for `npm run build`.

## Layout

```
public/            static files, served from /
src/app/           routes: layout.jsx, page.jsx, globals.css
src/components/    shared components
src/hooks/         custom hooks
src/api/services/  backend API calls
```

Add a route with `src/app/<name>/page.jsx`.
