# 🍋 LIMONADAS — Menú Web

Menú web artesanal para el negocio de limonadas, desarrollado con React, Tailwind CSS y animaciones de scroll con Framer Motion.

## 🌴 Características

- **Diseño tropical** inspirado en el logo de la marca
- **3 limonadas**: Normal, BlueBerry y DragonFrut
- **Animaciones al scroll** con Framer Motion
- **Responsive** — se ve bien en móvil y escritorio
- **Colores de marca**: amarillo limón, azul tropical, verde hoja

## 🚀 Cómo ejecutar

### Requisitos
- [Node.js](https://nodejs.org/) (versión 18 o superior)

### Instalación

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

### Build para producción

```bash
npm run build
```

Los archivos se generan en la carpeta `dist/`.

## 📁 Estructura

```
src/
├── components/
│   ├── Header.tsx        # Barra de navegación fija
│   ├── Hero.tsx          # Sección principal con logo
│   ├── MenuCard.tsx      # Tarjeta de cada limonada
│   ├── MenuSection.tsx   # Sección del menú
│   ├── AboutSection.tsx  # Sobre nosotros
│   ├── Footer.tsx        # Contacto y WhatsApp
│   └── FloatingElements.tsx  # Emojis flotantes de fondo
├── data/
│   └── menuItems.ts      # Datos de las 3 limonadas
└── App.tsx
```

## ✏️ Personalizar

- **Precios e ingredientes**: edita `src/data/menuItems.ts`
- **WhatsApp**: cambia el enlace en `src/components/Footer.tsx`
- **Colores**: ajusta `tailwind.config.js`
