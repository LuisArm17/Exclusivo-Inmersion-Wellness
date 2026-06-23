# Inmersión Wellness — Programa Postural para Odontóloga

Página web personalizada del programa de 8 sesiones de terapia manual.

## Estructura

```
inmersion-wellness/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos completos
├── js/
│   └── app.js          # Seguimiento de sesiones + interacciones
├── vercel.json         # Configuración de despliegue
└── README.md
```

## Despliegue en Vercel

### Opción 1: Desde GitHub (recomendado)

1. Sube este repositorio a GitHub
2. Ve a [vercel.com](https://vercel.com) e inicia sesión
3. Haz clic en "Add New Project"
4. Importa tu repositorio de GitHub
5. Vercel detectará automáticamente que es un sitio estático
6. Haz clic en "Deploy"

### Opción 2: Vercel CLI

```bash
npm install -g vercel
cd inmersion-wellness
vercel
```

## Funcionalidades

- ✅ **8 sesiones detalladas** con objetivos, técnicas y ejercicios en casa
- ✅ **Seguimiento de progreso** con marcado de sesiones completadas
- ✅ **Barra de progreso visual** actualizada en tiempo real
- ✅ **Recursos clínicos** integrados (ergonomía, rutinas, fotografía)
- ✅ **Videos de apoyo** con enlaces a tutoriales para cada sesión
- ✅ **Diseño responsivo** móvil y escritorio
- ✅ **Paleta de colores** basada en el logo de Inmersión Wellness
- ✅ **Persistencia local** — el progreso se guarda en el navegador

## Paleta de colores

| Variable | Color | Uso |
|----------|-------|-----|
| `--ocean-deep` | #0b1e2d | Fondos oscuros, texto |
| `--teal` | #00a8a8 | Acento principal |
| `--teal-light` | #38c8c8 | Acentos secundarios |
| `--sand-warm` | #f0f8f8 | Fondo claro |

## Tipografía

- **Títulos**: Cormorant Garamond (serif elegante)
- **Cuerpo**: Inter (sans-serif limpia)
