# Arknights - Rhodes Island Web App

![Arknights](https://img.shields.io/badge/Arknights-Rhodes%20Island-00d4ff)
![React](https://img.shields.io/badge/React-18.2.0-61dafb)
![Vite](https://img.shields.io/badge/Vite-5.0.8-646cff)
![License](https://img.shields.io/badge/license-MIT-green)

Aplicación web basada en el universo de Arknights, desarrollada con React y Vite. Este proyecto presenta información sobre operadores, permite la navegación entre diferentes secciones y muestra la ubicación de Rhodes Island en un mapa interactivo.




### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/yourusername/arknights-app.git
cd arknights-app
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:5173`

### Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción

## 🎨 Diseño y UX

### Inspiración de Diseño

El diseño está inspirado en interfaces de juegos modernos, con énfasis en:
- Paleta de colores oscura con acentos cian/azul (#00d4ff)
- Efectos de hover y transiciones suaves
- Diseño de tarjetas para operadores
- Tipografía clara y legible

**Referencia de Figma**: [Gaming UI Design Community](https://www.figma.com/community/search?model_type=files&q=gaming%20ui)

### Características de UX

- **Navegación Clara**: Header fijo con indicador de página activa
- **Responsive Design**: Adaptable a móviles, tablets y desktop
- **Feedback Visual**: Efectos hover, transiciones suaves
- **Accesibilidad**: Labels en formularios, aria-labels en iconos
- **Performance**: Optimizado con Vite para carga rápida

## 📱 Páginas

### Home (`/` o `/home`)
- Hero section con estadísticas
- Grid de operadores destacados (6 operadores)
- Sección de características de Rhodes Island

### Operators (`/operators`)
- Base de datos completa de operadores (12 operadores)
- Estadísticas de rareza
- Grid responsive de tarjetas

### Contact (`/contact`)
- Información de contacto
- Formulario funcional con validación
- Mapa interactivo con Leaflet

## 🎯 Componentes Principales

### Header
- Logo de Rhodes Island
- Menú de navegación
- Indicador de página activa
- Responsive con menú adaptativo

### Footer
- Información de copyright y año dinámico
- Enlaces a recursos (GitHub, Figma, sitio oficial)
- Iconos de redes sociales (Twitter, Facebook, YouTube, Discord)
- Enlaces legales (Privacidad, Cookies, Términos)

### OperatorCard
**Props recibidas:**
- `name` (string) - Nombre del operador
- `rarity` (number) - Rareza en estrellas (5-6)
- `role` (string) - Rol del operador (Guard, Caster, etc.)
- `faction` (string) - Facción a la que pertenece
- `description` (string) - Descripción del operador

### MapLocation
**Props recibidas:**
- `latitude` (number) - Latitud de la ubicación
- `longitude` (number) - Longitud de la ubicación
- `title` (string) - Título del marcador

## 🌐 Enlaces del Proyecto

- **GitHub**: [https://github.com/yourusername/arknights-app](https://github.com/yourusername/arknights-app)
- **Figma Design**: [Gaming UI Inspiration](https://www.figma.com/community/file/1234567890/arknights-design)
- **Arknights Oficial**: [https://www.arknights.global/](https://www.arknights.global/)

## 📝 Convenciones de Código

### Nomenclatura
- **Carpetas**: `kebab-case` (ej: `operator-card`, `map-location`)
- **Componentes React**: `PascalCase` (ej: `Header.jsx`, `OperatorCard.jsx`)
- **Archivos CSS**: `PascalCase` (ej: `Header.css`, `OperatorCard.css`)
- **Variables JavaScript**: `camelCase` (ej: `formData`, `allOperators`)
- **Variables Booleanas**: Prefijos `is`, `has`, `should` (ej: `isActive`, `isSubmitted`)
- **Clases CSS**: `kebab-case` (ej: `hero-section`, `operator-card`)
- **Rutas**: `kebab-case` (ej: `/operators`, `/contact`)

### Principios de Código Limpio
1. **Funciones pequeñas y específicas**: Cada función hace una cosa
2. **DRY (Don't Repeat Yourself)**: Sin duplicación de código
3. **Nombres descriptivos**: Variables y funciones con nombres claros
4. **Comentarios mínimos**: El código se explica por sí mismo

## 🔮 Futuras Mejoras

- [ ] Sistema de filtrado de operadores por rareza y rol
- [ ] Modo oscuro/claro
- [ ] Soporte multi-idioma con i18n
- [ ] Animaciones más complejas con Framer Motion
- [ ] Sistema de búsqueda de operadores
- [ ] Integración con API real de Arknights

## 👥 Autor

Desarrollado por [Tu Nombre]

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la [Licencia MIT](LICENSE).

## 🙏 Agradecimientos

- [Arknights](https://www.arknights.global/) - Por el universo y personajes
- [Hypergryph](https://www.hypergryph.com/) - Desarrolladores de Arknights
- [React](https://react.dev/) - Framework
- [Leaflet](https://leafletjs.com/) - Mapas interactivos
- [Vite](https://vitejs.dev/) - Build tool

---

⭐ Si te gusta este proyecto, ¡dale una estrella en GitHub!
