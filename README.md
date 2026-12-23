# 🍳 Recetario con filtros y modal — TW-V2

Ejercicio **TW-V2** de la Tarea 2 (nivel medio) del módulo **Diseño de Interfaces Web**.
Recetario web hecho con **Vue.js 3** y **Tailwind CSS v4**, con buscador, filtros por categoría y dificultad, detalle de cada receta en una ventana modal hecha a mano, recetas favoritas, ajuste de raciones y lista de la compra.

**Autor:** Cristian Timofte Sánchez · IES L'Estació · DAW
**Repositorio:** https://github.com/Cristian82-a/tw-v2-timoftesanchez

---

## ✨ Funcionalidades

### Requisitos funcionales
- **12 recetas** cargadas desde un JSON (`src/data/recetas.json`) con nombre, imagen, categoría, tiempo, dificultad, raciones, ingredientes y pasos.
- **Buscador** por nombre **o por ingrediente**, que no distingue mayúsculas ni tildes (`cesar` encuentra "Ensalada César").
- **Filtros** por categoría (chips seleccionables) y por dificultad (desplegable), combinables con el buscador.
- **Modal de detalle hecho a mano** con Tailwind (sin librerías) que se cierra de tres formas: con la **X**, con la tecla **Escape** o **pulsando fuera** (en el fondo oscuro).
- **Recetas favoritas** con un corazón en cada tarjeta y botón para **ver solo favoritas**.
- **Ajuste de raciones** (de 1 a 20) que **recalcula las cantidades** de los ingredientes.

### Ampliaciones opcionales
- **Persistencia de favoritas en `localStorage`**: siguen marcadas al recargar la página.
- **Lista de la compra** generada con las recetas favoritas: suma los ingredientes repetidos y permite marcarlos como comprados. Reutiliza el mismo componente `Modal`.

---

## 🛠️ Tecnologías

| Tecnología | Uso |
|---|---|
| Vue.js 3 (Composition API, `<script setup>`) | Componentes, estado y eventos |
| Vite | Servidor de desarrollo y compilación |
| Tailwind CSS v4 (`@tailwindcss/vite`) | Estilos, diseño responsive y transiciones |

---

## 🚀 Instalación y ejecución

Requisitos: **Node.js** (versión 20 o superior) y **npm**.

```bash
# 1. Clonar el repositorio
git clone https://github.com/Cristian82-a/tw-v2-timoftesanchez.git

# 2. Entrar en la carpeta
cd tw-v2-timoftesanchez

# 3. Instalar las dependencias
npm install

# 4. Arrancar el servidor de desarrollo
npm run dev
```

Después se abre en el navegador la dirección que indica la terminal (normalmente `http://localhost:5173/`).

Para generar la versión de producción: `npm run build`.

> La carpeta `node_modules` no se sube al repositorio (está en `.gitignore`); se crea con `npm install`.
---

## 🧩 Estructura de componentes

```
src/
├── App.vue                  → Componente raíz: estado global, filtros, favoritas y modales
├── main.js                  → Punto de entrada de la aplicación
├── style.css                → Importa Tailwind y oculta la X nativa del buscador
├── components/
│   ├── Cabecera.vue         → Título, total de recetas y botón de la lista de la compra
│   ├── Buscador.vue         → Campo de búsqueda (v-model con modelValue + emit)
│   ├── Filtros.vue          → Chips de categoría, dificultad y "solo favoritas" (3 v-model con nombre)
│   ├── TarjetaReceta.vue    → Tarjeta del catálogo con corazón de favorita y botón "Ver receta"
│   ├── Modal.vue            → Modal reutilizable con Teleport, Transition y slots
│   ├── DetalleReceta.vue    → Contenido del detalle: ingredientes, pasos y ajuste de raciones
│   └── ListaCompra.vue      → Lista de la compra con casillas para marcar lo comprado
├── data/
│   └── recetas.json         → Las 12 recetas
└── utils/
    ├── estilos.js           → Colores por categoría y por dificultad
    ├── filtros.js           → Normalizar texto, buscar, filtrar y sacar categorías
    ├── formato.js           → Formato de cantidades con coma decimal (es-ES)
    ├── almacenamiento.js    → Leer y guardar en localStorage con try/catch
    └── listaCompra.js       → Suma los ingredientes de varias recetas
```

### Comunicación entre componentes
- **App.vue** guarda el estado (búsqueda, filtros, favoritas, receta abierta) y lo pasa a los hijos por **props**.
- Los hijos avisan de los cambios con **`emit`**: `abrir`, `favorito`, `cerrar`, `abrirLista` y los `update:...` de `v-model`.
- **`v-model`** en componentes propios: `Buscador` usa `modelValue`, y `Filtros` usa tres `v-model` con nombre (`categoria`, `dificultad` y `soloFavoritas`).
- **`computed`** para todo lo que se calcula: recetas filtradas, categorías, cantidades ajustadas a las raciones y lista de la compra.

### Componente Modal reutilizable
- Usa **`<Teleport to="body">`** para pintarse por encima de toda la página.
- Usa **`<Transition>`** con clases de Tailwind para aparecer y desaparecer con un fundido.
- Tiene tres **slots**: `cabecera` (con título por defecto), el slot por defecto (contenido) y `pie`.
- Se usa **dos veces**: para el detalle de la receta (con los tres slots) y para la lista de la compra (solo con el slot por defecto).

---

## 📱 Diseño responsive

| Vista | Rejilla de recetas | Filtros | Modal |
|---|---|---|---|
| Móvil (< 640 px) | 1 columna | Chips en varias filas | Hoja pegada abajo, solo esquinas superiores redondeadas |
| Tablet (640–1023 px) | 2 columnas | Chips arriba y dificultad debajo | Centrado, ingredientes en 2 columnas |
| Escritorio (≥ 1024 px) | 3 columnas | Chips y dificultad en la misma fila | Centrado |

---

## 💡 Decisiones tomadas

- **Imágenes con emoji sobre degradado** en vez de fotos externas, para que la app no dependa de enlaces que puedan dejar de funcionar. El color del degradado depende de la categoría.
- **Búsqueda sin tildes ni mayúsculas** con `normalize('NFD')`, para que sea más cómoda.
- **X nativa del buscador oculta** con CSS, porque el navegador añadía una segunda X junto a la del componente.
- **Filtros en fila solo a partir de `lg`**: con `md` el desplegable de dificultad se cortaba en tablet.
- **La receta del modal se guarda aparte** de `modalAbierto`, para que el contenido no desaparezca durante la animación de cierre.
- **Bloqueo del scroll de fondo** con un `watch` mientras el modal está abierto.
- **Singular y plural** en las raciones ("1 ración" / "3 raciones").

---

## 🤖 Origen del código y uso de IA

El proyecto se ha desarrollado paso a paso con la ayuda de un asistente de IA (**Claude, de Anthropic**), que propuso el código de cada fase. Yo he creado el proyecto, he pegado y revisado cada archivo, he probado cada funcionalidad en móvil, tablet y escritorio y he hecho los commits. Cuando aparecieron errores (pegados incompletos, la doble X del buscador, el desplegable cortado en tablet, el plural de "raciones"), los detectamos en las pruebas y los corregimos.

Los datos de las recetas son de elaboración propia. No se ha usado ninguna librería de componentes: el modal, los chips y la lista de la compra están hechos solo con Vue y Tailwind.
