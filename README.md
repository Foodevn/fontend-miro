```powershell
docker build `
  --build-arg NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co `
  --build-arg NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=xxxxx `
  --build-arg NEXT_PUBLIC_SOCKET_URL=http://localhost:5555 `
  --build-arg SUPABASE_SERVICE_ROLE_KEY=xxxxx `
  -t my-next-app-miro .
```

```
docker run -d -p 3000:3000 `
  -e SUPABASE_SERVICE_ROLE_KEY=xxxxx `
  my-next-app-miro

```
