# Proyecto Abogados — Scaffold

Este repositorio contiene un scaffold inicial para la especificación `proyecto abogados.pdf`.

Stack principal:
- Next.js (App Router) + TypeScript
- TailwindCSS
- Firebase (Auth, Firestore, Storage, Cloud Functions)
- Integración con WhatsApp Cloud API (stubs)

Contenido del scaffold:
- Estructura básica en `src/` con componentes, servicios y página de inicio
- `src/services/firebaseClient.ts` – inicialización de Firebase
- `src/app/api/whatsapp/route.ts` – webhook stub
- `functions/notifyWhatsApp.ts` – Cloud Function stub de notificaciones
- Archivos de configuración de Next/Tailwind/TS
- `proyecto_abogados_extracted.txt` (especificación original extraída)

Getting started (local):

1. Instala dependencias:

```powershell
npm install
```

2. Crea un archivo `.env.local` con las variables de entorno (ver `.env.example`).

Note about secrets

 - Never commit `.env.local` with real credentials. This project includes `.env.example` with placeholders; create a local `.env.local` and populate it with your Firebase values (API key, authDomain, projectId, storageBucket, appId, messaging sender id and measurement id) and your WhatsApp / OpenAI credentials.
 - The repository's `.gitignore` already excludes `.env.local` so it should not be added to source control.

3. Ejecutar en modo dev:

```powershell
npm run dev
```

5. Validar typescript (sanity check):

```powershell
npm run type-check
```

4. Para desplegar en Vercel, conecta el repositorio y configura variables de entorno en Vercel.

## Firebase and Deployment checklist

- Add Firebase project and populate the environment variables listed in `.env.example` into Vercel's variables.
 - Add Firebase project and populate the environment variables listed in `.env.example` into Vercel's variables.
- If using Cloud Functions deploy the `functions/` folder with the Firebase CLI (`firebase deploy --only functions`).

Admin & invites (server-only)

 - This scaffold includes an admin helper (`src/services/admin.server.ts`) and API endpoints to create invites (`/api/admin/invite`) and redeem them (`/api/admin/redeem`). These endpoints use the Firebase Admin SDK and therefore require server-only environment variables: `FIREBASE_ADMIN_CLIENT_EMAIL`, `FIREBASE_ADMIN_PRIVATE_KEY` and `FIREBASE_ADMIN_PROJECT_ID`.
 - Protect the invite route by setting a strong server secret `ADMIN_API_KEY` in your hosting environment. The client currently uses `NEXT_PUBLIC_ADMIN_API_KEY` only for quickly testing in development — DO NOT use a public admin key in production.
 - Install `firebase-admin` in the project to use these admin helpers:

```powershell
npm install firebase-admin --save
```

If you run into dependency resolution issues with Next/other libs, try installing with legacy peer deps:

```powershell
npm install --legacy-peer-deps
```
- Configure WhatsApp Cloud API webhook to point to `https://<your-vercel-domain>/api/whatsapp`.
- Ensure Firestore rules are set according to `firebase.rules` before running in production.

## Production notes

- Secure admin-only routes with custom claims and middleware.
 - Secure admin-only routes with custom claims and middleware.
 - Before deploying to production, review and deploy `firebase.rules` and `storage.rules` to Firestore and Storage respectively.
- Use storage signed URLs for secure temporary downloads rather than exposing public buckets.
- Add monitoring and rate-limiting for Webhooks/Cloud Functions.

-Próximos pasos recomendados:
- Implementar autenticación y roles en Firebase
- Añadir CRUD completo de casos (Firestore) y subida de archivos a Storage
- Añadir chat en tiempo real (listeners Firestore)
- Implementar Cloud Functions para envíos automáticos y conexión con WhatsApp/IA

Si quieres que empiece a trabajar en la Fase 1 (MVP: auth, roles y casos CRUD), dime y me pongo a ello.
