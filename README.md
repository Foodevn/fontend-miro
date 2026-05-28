# Miro Clone - Frontend

## Mo ta

- Ung dung web mo phong Miro: tao board/space, thao tac tren canvas, quan ly thanh vien.
- Dang ky, dang nhap, va luu du lieu thong qua Supabase.
- Dong bo real-time (Yjs + Socket.io) va hien thi presence/cursor.
- Ho tro ve bang tldraw va Excalidraw.

## Stack cong nghe

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4
- Supabase (Auth + SSR client)
- Socket.io client
- Yjs + y-protocols
- Tldraw, Excalidraw

## Cau hinh moi truong

- Tao [fontend/.env.local](fontend/.env.local) tu [fontend/.env.example](fontend/.env.example).

| Bien                                   | Ghi chu                        |
| -------------------------------------- | ------------------------------ |
| `NEXT_PUBLIC_SUPABASE_URL`             | Supabase project URL           |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key                |
| `SUPABASE_SERVICE_ROLE_KEY`            | Service role key (server-only) |
| `NEXT_PUBLIC_SOCKET_URL`               | URL cua realtime server        |

## Cach chay

- Chay lenh duoi day trong thu muc [fontend](fontend).
- Cai dat: `npm install`
- Dev: `npm run dev` (mac dinh http://localhost:3000)
- Build: `npm run build`
- Start: `npm run start`
- Lint: `npm run lint`

## Docker (tuy chon)

- Build image:

```powershell
docker build `
  --build-arg NEXT_PUBLIC_SUPABASE_URL=https://<your-project>.supabase.co `
  --build-arg NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<your-publishable-key> `
  --build-arg NEXT_PUBLIC_SOCKET_URL=http://localhost:4000 `
  --build-arg SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key> `
  -t miro-frontend .
```

- Run container:

```powershell
docker run -d -p 3000:3000 `
  -e SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key> `
  miro-frontend
```
