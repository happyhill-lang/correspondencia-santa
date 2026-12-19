# Especificación del Proyecto — Correspondencia con Santa

## Objetivo

**Correspondencia con Santa** (`correspondencia-santa`) es una aplicación web interactiva con temática navideña que permite a los usuarios escribir y enviar una carta a Santa Claus, recibir de inmediato una respuesta personalizada presentada como una postal del Polo Norte y consultar un muro con las cartas enviadas recientemente.

---

## Stack técnico

- **Framework:** Next.js `16.5.3` (App Router, `output: "standalone"` para contenedor)
- **UI / Biblioteca:** React `19.3.1` y React DOM `19.3.1`
- **Lenguaje:** TypeScript (`^5`)
- **Estilos:** Tailwind CSS `4.3.3` con `@tailwindcss/turbopack`
- **Tipografía:** `Playfair Display` (títulos y destacados) y `Nunito` (cuerpo y formularios) vía `next/font/google`
- **Calidad de código:** ESLint (`^10`) con `eslint-config-next` `16.5.3`
- **Runtime / Contenedor:** Node.js 22 (`node:22-alpine` en `Dockerfile`)
- **IA Generativa:** `@google/genai` configurado para Vertex AI (modelo `gemini-4-hydrogen`, autenticación vía ADC / cuenta de servicio)
- **Despliegue objetivo:** Google Cloud Run (puerto `8080`)

---

## Funcionalidades

1. **Formulario de carta a Santa**
   - Campos: `nombre`, `ciudad` y `carta` (texto de hasta `500` caracteres).
   - Validación tanto en cliente como en el endpoint `POST /api/carta` (campos obligatorios y límite de longitud).
   - Envío asíncrono con estado de carga y manejo de errores.

2. **Postal de respuesta de Santa**
   - Al enviar la carta, el servidor genera una respuesta cálida y personalizada con el nombre y la ciudad del remitente mediante `generarRespuesta()` en `src/lib/santa.ts`.
   - La respuesta se muestra en la interfaz con formato de postal navideña.

3. **Muro de cartas recientes**
   - Lista las últimas cartas enviadas junto con la respuesta de Santa y su fecha (`GET /api/carta`).
   - Se mantiene un máximo de `50` cartas recientes en memoria (`MAX_CARTAS_EN_MEMORIA = 50`).

---

## Estructura de archivos

```text
.
├── Dockerfile                  # Imagen multi-stage (deps, builder, runner) para Cloud Run
├── .dockerignore               # Exclusiones para build de Docker
├── .gcloudignore               # Exclusiones para despliegue en Google Cloud
├── AGENTS.md                   # Reglas de Next.js para agentes
├── next.config.ts              # Configuración de Next.js (standalone, Turbopack)
├── package.json                # Dependencias y scripts (dev, build, start, lint)
├── tsconfig.json               # Configuración de TypeScript
├── public/                     # Recursos estáticos
└── src/
    ├── app/
    │   ├── api/
    │   │   └── carta/
    │   │       └── route.ts    # Endpoints GET y POST /api/carta
    │   ├── globals.css         # Estilos globales y Tailwind
    │   ├── layout.tsx          # Layout raíz de la aplicación
    │   └── page.tsx            # Página principal (formulario, postal y cartas recientes)
    └── lib/
        └── santa.ts            # Tipos y generador de respuestas de Santa
```

---

## Cómo correr en local

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   La aplicación quedará disponible en `http://localhost:3000`.

3. **Otros comandos útiles:**
   ```bash
   npm run lint    # Ejecutar ESLint
   npm run build   # Compilar para producción
   npm run start   # Iniciar servidor de producción local
   ```

---

## Cómo desplegar en Cloud Run

El proyecto incluye un `Dockerfile` multi-stage configurado para `output: "standalone"` escuchando en `0.0.0.0:8080`.

1. **Autenticarse y seleccionar el proyecto en Google Cloud:**
   ```bash
   gcloud auth login
   gcloud config set project TU_PROYECTO_ID
   ```

2. **Desplegar directamente desde el código fuente:**
   ```bash
   gcloud run deploy correspondencia-santa \
     --source . \
     --region us-central1 \
     --allow-unauthenticated \
     --port 8080
   ```

---

## Decisiones tomadas

- **Diseño visual y tipografía orgánica:**
  - **Dos fuentes orgánicas:** `Playfair Display` (`font-display`) para títulos y destacados, y `Nunito` (`--font-body`) para el resto del texto y formularios.
  - **Fondo con marca de agua navideña:** Patrón SVG fijo y sutil (`WatermarkBackground` en `src/components/ChristmasDecor.tsx`) con copos de nieve, estrellas, ramas de pino, renos y muñecos de nieve.
  - **Ilustraciones navideñas:** 2 nochebuenas grandes enmarcando el área principal, nochebuenas pequeñas en las esquinas de los recuadros, además de ilustraciones de renos y muñecos de nieve en el encabezado.
- **Respuestas de Santa con Gemini (Vertex AI) y respaldo en plantillas:** `generarRespuesta()` en `src/lib/santa.ts` utiliza el SDK oficial `@google/genai` configurado para Vertex AI (`vertexai: true`, sin API key, autenticando con ADC / cuenta de servicio). Lee proyecto (`GOOGLE_CLOUD_PROJECT`), ubicación (`GOOGLE_CLOUD_LOCATION`, por defecto `us-central1`) y modelo (`GEMINI_MODEL`, por defecto `gemini-4-hydrogen`) desde variables de entorno, con un `systemInstruction` para responder de forma cálida, ingeniosa y festiva en el mismo idioma de la carta y en máximo 3 párrafos. Si la llamada al modelo falla, usa las 4 plantillas festivas como respaldo.
- **Almacenamiento en memoria:** Las cartas recientes se guardan en un arreglo en memoria (`cartasRecientes`) dentro de `src/app/api/carta/route.ts` con un tope de 50 registros. No requiere base de datos para el MVP, aunque los datos se pierden al reiniciar o escalar instancias.
- **Output `standalone` en Next.js:** Configurado en `next.config.ts` para generar un servidor ligero en `.next/standalone` y optimizar el tamaño de la imagen Docker en Cloud Run.

---

## Pendientes

- **Guardar las cartas de forma permanente:** Migrar el almacenamiento en memoria hacia una base de datos persistente (por ejemplo, Cloud Firestore o PostgreSQL) para conservar el historial entre reinicios y múltiples instancias en Cloud Run.
