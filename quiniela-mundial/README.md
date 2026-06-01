# ⚽ Quiniela Mundial 2026 · Papalote Museo del Niño

Aplicación web interna para que los colaboradores registren su quiniela del Mundial 2026.

---

## 📋 Qué incluye

- Registro con nombre y área
- Selección de ganador por cada uno de los 12 grupos
- Elección de Campeón y Subcampeón
- Envío opcional de resumen por correo
- Vista pública de resultados en tiempo real
- Panel admin privado (contraseña: `MundialPapalote26`)

---

## 🚀 Guía de despliegue (paso a paso)

### PASO 1 — Crear proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) → **New project**
2. Ponle nombre: `quiniela-mundial-2026`
3. Elige una contraseña segura para la base de datos
4. Región: **South America (São Paulo)** → más cercana a México
5. Espera ~2 minutos a que el proyecto se inicialice
6. Ve a **SQL Editor** → **New query**
7. Copia y pega todo el contenido de `supabase-schema.sql` → **Run**
8. Ve a **Settings → API** y copia:
   - `Project URL`
   - `anon public` key
   - `service_role` key (la secreta, solo para Netlify)

---

### PASO 2 — Crear cuenta en Resend

1. Ve a [resend.com](https://resend.com) → **Sign up** (gratis)
2. Ve a **API Keys** → **Create API Key** → copia la clave
3. **Opcional pero recomendado:** en **Domains**, agrega y verifica tu dominio para enviar desde tu correo institucional. Si no tienes dominio propio, los correos saldrán de `onboarding@resend.dev` (funciona para pruebas).

---

### PASO 3 — Subir el código a GitHub

1. Crea un repositorio nuevo en [github.com](https://github.com)
2. Sube todos los archivos de esta carpeta al repositorio

---

### PASO 4 — Desplegar en Netlify

1. Ve a [netlify.com](https://netlify.com) → **Add new site → Import an existing project**
2. Conecta con GitHub y selecciona tu repositorio
3. Configuración de build:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click en **Deploy site**
5. Una vez desplegado, ve a **Site settings → Environment variables** y agrega todas las variables del archivo `.env.example`:

| Variable | Valor |
|---|---|
| `VITE_SUPABASE_URL` | URL de tu proyecto Supabase |
| `VITE_SUPABASE_ANON_KEY` | Clave anon de Supabase |
| `SUPABASE_URL` | Misma URL de Supabase |
| `SUPABASE_SERVICE_KEY` | Clave service_role de Supabase |
| `RESEND_API_KEY` | Tu API key de Resend |
| `RESEND_FROM_EMAIL` | Ej: `Quiniela Papalote <quiniela@tudominio.com>` |

6. Ve a **Deploys → Trigger deploy** para que tome las variables de entorno

---

### PASO 5 — Probar la app

1. Abre la URL de tu sitio en Netlify (algo como `quiniela-mundial.netlify.app`)
2. Registra una quiniela de prueba
3. Verifica que aparezca en Supabase (Table Editor → quinielas)
4. Prueba el panel admin en `tu-url.netlify.app/#admin`
5. (Opcional) Prueba el envío de correo con una dirección real

---

## 🔗 URLs importantes dentro de la app

| URL | Descripción |
|---|---|
| `/` | Registro y quiniela |
| `/#resultados` | Resultados públicos en tiempo real |
| `/#admin` | Panel administrador (contraseña requerida) |

---

## 🎨 Paleta de colores Papalote

| Color | Hex |
|---|---|
| Azul principal | `#0033A0` |
| Verde-amarillo | `#A8B400` |
| Naranja | `#EFA016` |
| Cian | `#009FDA` |

---

## 🛠 Desarrollo local

```bash
# Instalar dependencias
npm install

# Crear archivo de variables de entorno
cp .env.example .env.local
# Edita .env.local con tus valores reales

# Correr en modo desarrollo
npm run dev
```

---

## 📝 Notas

- Un colaborador solo puede registrarse una vez (combinación nombre + área única)
- Los correos son completamente opcionales
- El panel admin se protege con contraseña del lado del servidor (Netlify Function)
- Gratis para hasta ~100,000 registros en Supabase y ~3,000 correos/mes en Resend
