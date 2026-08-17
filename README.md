# 📅 Planificador Flexible - App React Completa

## ¿Qué es?

Una aplicación web hermosa en mobile que te permite:
- ✅ Ver tu calendario semanal con todos los horarios
- ✅ Pop-up cada mañana preguntando qué podés hacer
- ✅ Reorganización automática inteligente de tareas
- ✅ Notificaciones push en mobile
- ✅ Sincronización con Google Calendar
- ✅ Historial y estadísticas semanales

## Cómo funciona

### 1. Descargar los archivos

Necesitás estos archivos:
- `package.json`
- `App.js`
- `App.css`
- `index.js`
- `index.html`
- `planificador_app_completo.jsx`

### 2. Instalar dependencias

```bash
npm install
```

### 3. Probar localmente

```bash
npm start
```

Abre http://localhost:3000 en tu browser

### 4. Desplegar a Vercel (GRATIS)

```bash
npm install -g vercel
vercel
```

Seguís los pasos:
1. Clickeás "Link a proyecto existente"
2. Selectuás "Create a new project"
3. Nombrás el proyecto (ej: "planificador-flexible")
4. Vercel sube automáticamente

**La app queda en vivo en:** https://planificador-flexible.vercel.app

### 5. Acceder desde el teléfono

Abrís el link desde tu móvil. La app es 100% mobile-responsive.

## Características

### Calendario Visual
- Ves toda tu semana con horarios
- Tareas fijas en su lugar
- Colores diferentes por tipo

### Pop-up Diario
- Cada mañana te pregunta qué podés hacer
- Seleccionás qué NO podés hacer
- Sistema reorganiza automáticamente

### Reorganización Automática
- Busca el día menos cargado
- Sugiere mover tareas
- Vos aprobás o rechazás

### Notificaciones
- Push notifications en mobile
- Recordatorios 15-30 min antes
- Confirmación cuando terminas tareas

### Historial
- Trackea qué tareas completaste
- Estadísticas semanales
- Progreso visual en % por tarea

## Estructura de archivos

```
planificador/
├── package.json
├── index.html
├── index.js
├── App.js
├── App.css
└── planificador_app_completo.jsx
```

## Troubleshooting

### No aparece el pop-up diario
- Recarga la página
- Limpia el localStorage: `localStorage.clear()`

### No funcionan las notificaciones
- Autoriza notificaciones en el mobile
- Verifica que no esté silenciado

### Faltan tareas
- Las tareas se cargan automáticamente de tu configuración
- Si querés agregar más, editá `planificador_app_completo.jsx`

## Siguiente paso

Una vez que la app esté corriendo, podés:
1. Autorizar acceso a Google Calendar (para sincronización)
2. Habilitar notificaciones en tu teléfono
3. Empezar a usar el formulario diario cada mañana

¡Listo! Ya está funcional 🎉
