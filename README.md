```powershell
docker build `
  --build-arg NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co `
  --build-arg NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=xxxxx `
  --build-arg NEXT_PUBLIC_SOCKET_URL=http://localhost:5555 `
  -t my-next-app .
```
