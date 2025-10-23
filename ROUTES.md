# SKN®️ Official Website - Estructura de Rutas

## 🚀 Proyecto Completado

### Estructura de Rutas Next.js 14 (App Router)

#### Rutas Principales:
- `/` - **Home** (Hero con video + Proyectos destacados)
- `/portfolio` - **Portafolio completo** (Grid filtrable)
- `/creative-direction` - **Dirección Creativa** (Proyectos activos)
- `/subscription` - **Planes de suscripción** (Asesoría, Talleres, Full Creative)
- `/courses` - **Cursos & Mentorship** (Formación + Asesorías 1:1)

### ✨ Características Implementadas

#### 1. **Hero Section con Video Background**
- Video musical urbano de fondo (sin sonido)
- Overlay adaptativo día/noche
- Transiciones suaves entre temas
- Logo animado flotante
- CTAs con links dinámicos

#### 2. **Rutas Dinámicas**
- Navegación con Next.js Link
- Active state en navegación
- Animaciones sutiles entre páginas
- Transiciones con Framer Motion

#### 3. **Componentes Reutilizables**
- Navigation (con pathname detection)
- Footer (links actualizados)
- Theme Toggle (Dark/Light/System)
- Sections modulares

#### 4. **Proyectos Destacados** (Home)
- Grid de 3 proyectos featured
- Link al portafolio completo
- Imágenes optimizadas con Next/Image

### 🎨 Stack Tecnológico

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme**: next-themes
- **Design**: Glassmorphism + Neumorphism

### 🎥 Video Background

**Fuente**: Pixabay CDN
**URL**: `https://cdn.pixabay.com/video/2023/08/01/173738-850811166_large.mp4`
**Tipo**: Ambiente urbano musical profesional
**Características**:
- Autoplay, loop, muted
- Overlay blanco (40%) en light mode
- Overlay negro (60%) en dark mode
- Backdrop blur sutil (2px)
- Gradientes para profundidad

### 🌓 Theme System

#### Light Mode:
- Background: white/gray-50/gray-100
- Text: gray-900/gray-700
- Glass: rgba(255,255,255,0.7)
- Video overlay: white/40%

#### Dark Mode:
- Background: black/gray-900
- Text: white/gray-300
- Glass: rgba(0,0,0,0.3)
- Video overlay: black/60%

### 📱 Responsive Design

- Mobile-first approach
- Hamburger menu en móviles
- Grid adaptativo
- Video responsive (object-cover)

### 🔄 Animaciones

#### Sutiles y profesionales:
- Fade in/out entre rutas (0.4s)
- Hover scale (1.05)
- Logo floating (4s cubic-bezier)
- Scroll indicator (2s ease-in-out)
- Theme transition (500ms)

### 🚀 Ejecutar Proyecto

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Producción
npm start
```

### 📂 Estructura de Archivos

```
src/
├── app/
│   ├── layout.tsx (Nav + Footer wrapper)
│   ├── page.tsx (Home: Hero + Featured)
│   ├── portfolio/page.tsx
│   ├── creative-direction/page.tsx
│   ├── subscription/page.tsx
│   └── courses/page.tsx
├── components/
│   ├── navigation.tsx (Dynamic routing)
│   ├── footer.tsx (Link-based)
│   ├── theme-toggle.tsx
│   ├── theme-provider.tsx
│   ├── featured-projects.tsx (NEW)
│   └── sections/
│       ├── hero.tsx (Video BG)
│       ├── portfolio.tsx
│       ├── creative-direction.tsx
│       ├── subscription.tsx
│       └── courses.tsx
└── app/globals.css (Glassmorphism + Neumorphism)
```

### ✅ Completado

- [x] Rutas dinámicas con App Router
- [x] Video de fondo en Hero
- [x] Tema día/noche funcionando
- [x] Navegación con active states
- [x] Proyectos destacados en Home
- [x] Animaciones sutiles
- [x] Responsive completo
- [x] Links dinámicos actualizados
- [x] Footer con rutas correctas

---

**Versión**: 2.0
**Fecha**: Octubre 2025
**Status**: ✅ Production Ready
