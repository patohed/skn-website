# SKN®️ Official Website - Demo Frontend

![SKN®️ Logo](https://img.shields.io/badge/SKN®️-Ecosistema%20Creativo%20Premium-9333EA?style=for-the-badge)

## 🎨 Descripción

Demo frontend del sitio web oficial de SKN®️ - Ecosistema Creativo Premium. Plataforma que integra dirección creativa, producción audiovisual y branding de alto impacto.

## 🚀 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Componentes UI**: Shadcn/ui
- **Animaciones**: Framer Motion
- **Iconos**: Lucide React
- **Temas**: next-themes (Dark/Light/System)

## ✨ Características

### 🎯 Secciones Principales

1. **Landing Page / Home**
   - Logo SKN®️ animado con efectos de glow
   - Manifiesto del ecosistema creativo
   - Navegación directa a todas las secciones
   - Background dinámico con partículas flotantes
   - Selector de idioma (ES/EN)

2. **Portafolio**
   - Grid visual de proyectos destacados
   - Filtros por categoría (Videoclips, Branding, Producción, Campañas)
   - Tarjetas interactivas con información de cliente y rol
   - Hover effects con glassmorphism

3. **Dirección Creativa**
   - Proyectos Musicales (Teorema, SR Bando, PepeFly)
   - Plantado Podcast - Lucas Espinoza
   - BackRoom on the Road
   - Cards con imágenes y descripción detallada

4. **Suscripción**
   - 3 planes de servicio (Asesoría, Taller, Full Creative)
   - Pricing transparente
   - Botones de contacto directo (Email y WhatsApp)
   - Plan destacado con efectos premium

5. **Cursos & Mentorship**
   - Catálogo de cursos (Dirección Creativa 101, Producción Musical Visual, Branding)
   - Asesorías 1:1 personalizadas
   - Formulario de inscripción
   - Información detallada de duración y nivel

### 🎨 Efectos de Diseño

- **Glassmorphism**: Fondos translúcidos con blur
- **Neumorphism**: Sombras suaves en modo claro/oscuro
- **3D Layer Effects**: Transformaciones y profundidad
- **Animaciones suaves**: Hover effects, transitions, framer-motion
- **Gradientes premium**: Purple (#9333EA) + Pink + Black

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar servidor de producción
npm start
```

## 🛠️ Estructura del Proyecto

```
skan-demo/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Layout principal con ThemeProvider
│   │   ├── page.tsx            # Home page
│   │   └── globals.css         # Estilos globales + custom CSS
│   ├── components/
│   │   ├── sections/
│   │   │   ├── hero.tsx        # Landing section
│   │   │   ├── portfolio.tsx   # Portfolio grid
│   │   │   ├── creative-direction.tsx
│   │   │   ├── subscription.tsx
│   │   │   └── courses.tsx
│   │   ├── navigation.tsx      # Nav bar con scroll effect
│   │   ├── footer.tsx          # Footer con links
│   │   ├── theme-provider.tsx  # Context provider
│   │   └── theme-toggle.tsx    # Dark/Light switcher
│   └── lib/
│       └── utils.ts            # Utilidades (cn helper)
├── public/                     # Assets estáticos
├── tailwind.config.ts          # Config de Tailwind + custom theme
├── tsconfig.json
├── next.config.mjs
└── package.json
```

## 🎨 Personalización

### Colores del Tema

Los colores principales se definen en `tailwind.config.ts`:

```typescript
colors: {
  skn: {
    purple: "#9333EA",
    dark: "#0a0a0a",
    light: "#f5f5f5",
  },
}
```

### Efectos de Glassmorphism

Utiliza las clases custom en `globals.css`:

```css
.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
```

## 🌐 Deployment

El proyecto está listo para deploy en:

- **Vercel** (recomendado para Next.js)
- **Netlify**
- **Railway**
- Cualquier hosting con soporte para Node.js

```bash
# Deploy en Vercel
vercel

# O push a GitHub y conecta con Vercel
git push origin main
```

## 📱 Responsive Design

Totalmente responsive con breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Configuración de Tema

El theme switcher soporta 3 modos:
- 🌞 **Light**: Tema claro
- 🌙 **Dark**: Tema oscuro (default)
- 💻 **System**: Según preferencia del sistema

## 📄 Licencia

© 2025 SKN®️ Ecosistema Creativo Premium. Todos los derechos reservados.

---

**Desarrollado con** ❤️ **usando Next.js + Tailwind CSS**

🟣 **SKN®️** - Ecosistema Creativo Premium
