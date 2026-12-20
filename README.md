# Portfolio

[Aman Soni’s portfolio](https://amansoni-dev.vercel.app/) combines Sanity content, local project data and a conversational interface in Next.js and TypeScript.

```mermaid
flowchart LR
  CMS[Sanity] --> Site[Next.js]
  Data[Local project data] --> Site
  Site --> Chat[POST /api/chat] --> Copilot[runCopilotChat]
```

## Local development

Use Node.js and npm. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` in `.env.local` for a development dataset. The API version defaults in `src/sanity/env.ts`. Run `npm ci`, then `npm run dev` and open http://localhost:3000.

For chat, review `GROQ_API_KEY`, `GROQ_MODEL_NAME`, `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`. Keep privileged values server-side. Dashboard access uses `DASHBOARD_PASSWORD` and `DASHBOARD_SESSION_SECRET`. Leave production hooks disconnected.

## Review before deployment

Run `npm run lint`. Check a project link by keyboard and at mobile width. Compare `src/data/ai-projects.ts` with Sanity entries and the rendered page. Two content sources make static editing easy but allow descriptions to drift. Check the response to malformed chat input in `src/app/api/chat/route.ts` before testing with a provider. There is no dedicated test script. Next step is a browser test for case-study navigation.
