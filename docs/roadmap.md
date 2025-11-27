# Roadmap y Backlog (resumen)

Fase 0 — Scaffolding (Completado)
- Next.js + TypeScript + Tailwind
- Estructura base, servicios y componentes básicos
- Webhook y Cloud Functions stubs

Fase 1 — MVP Core (Sugerido)
- Autenticación completa (Firebase Auth) con registro por invitación
- Roles y permisos (Admin, Lawyer, Assistant, Client)
- CRUD de casos + Storage (documentos) + timeline básico
- Chat interno para casos (Firestore realtime)

Fase 2 — Integraciones
- WhatsApp Cloud API (webhook, Cloud Functions para notificaciones)
- Asistente IA (IA por WhatsApp, LLM queries y respuestas con links)
- Notificaciones push y agenda integrada

Fase 3 — Hardening y despliegue
- Reglas de seguridad Firestore refinadas
- Tests e2e & unit
- Despliegue automático a Vercel

Prioridades iniciales (MVP):
1. Auth + Roles
2. Cases CRUD + Storage
3. Chat internal + Timeline
4. WhatsApp webhook + IA assistant (basic)

Si quieres que empiece con Fase 1 (MVP) lo hago ahora mismo y empiezo por la autenticación segura y el registro por invitación.
