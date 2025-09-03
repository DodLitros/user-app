# 🧑‍💻 Prueba Técnica – Listado de Usuarios con Microfrontend

Aplicación en **React** + **TailwindCSS** que consume la [RandomUser API](https://randomuser.me/), mostrando un listado paginado y detallado de usuarios.  
El diseño es modular, escalable y mantenible, siguiendo principios de microfrontend y una paleta de colores corporativa.

---

## 🎨 Paleta de colores

- Azul oscuro: `#070A4D`
- Azul principal: `#1722FF`
- Azul claro: `#A2A7FF`
- Amarillo: `#FFD117`
- Blanco

---

## 🚀 Características principales

- **Barra lateral fija:** Detalle del usuario siempre visible a la derecha, con scroll independiente.
- **Listado de usuarios:** Ordenado alfabéticamente, búsqueda en tiempo real, paginación con botones y salto a página.
- **Detalle de usuario:** Avatar, datos generales, login, dirección y registro.
- **Skeleton loader:** Placeholder animado mientras no hay usuario seleccionado.
- **Estilos modernos:** TailwindCSS, transiciones suaves, diseño responsivo.
- **Arquitectura modular:** Separación clara en microfrontends y componentes reutilizables.

---


> _Reemplaza las URLs de las imágenes por tus capturas reales si lo deseas._

---

## 🏗️ Estructura del proyecto

```
src/
│
├── App.jsx
├── index.css
├── main.jsx
│
├── components/
│   ├── Pagination.jsx
│   ├── SearchBar.jsx
│   └── UserDetailSkeleton.jsx
│
└── microfrontend/
    ├── UserDetail.jsx
    └── UserListApp.jsx
```

---

## ⚙️ Tecnologías usadas

- [React 18+]
- [TailwindCSS (por CDN)] 
- [RandomUser API](https://randomuser.me/)
- JavaScript (ES6+)
- Arquitectura orientada a microfrontends

---

## ✨ Funcionalidades

- 🔍 **Búsqueda en tiempo real:** Filtra usuarios por nombre y apellido.
- 📄 **Paginación:** Navega entre páginas, salta a una página específica, validación de entrada.
- 🖼️ **Detalle lateral:** Muestra información completa del usuario seleccionado.
- 💨 **Skeleton loader:** Animación de carga mientras no hay usuario seleccionado.
- 🎨 **Estilos modernos:** Paleta corporativa, transiciones.
- 🧩 **Componentes reutilizables:** Fácil de mantener y escalar.

---

## 🚦 Instalación y ejecución

```bash
# 1. Instala dependencias
npm install

# 2. Ejecuta en modo desarrollo
npm run dev
```

La app estará disponible en [http://localhost:5173](http://localhost:5173) (Vite) o el puerto configurado.

---

## 📝 Notas adicionales

- El orden alfabético se realiza después de obtener los usuarios desde la API.
- La paginación está configurada por defecto en 20 elementos por página (ajustable).
- La experiencia es fluida, con feedback visual inmediato (pulses, hover, skeleton).
- La arquitectura facilita la integración futura de más microfrontends o reemplazo de componentes.
- Fuente global: **Roboto**, importada desde Google Fonts.

---

## 📁 Estructura recomendada de componentes

- **components/**: Elementos reutilizables (Pagination, SearchBar, Skeleton, etc.)
- **microfrontend/**: Vistas principales (UserListApp, UserDetail)

---

## 📌 Resultado esperado

Una aplicación modular, escalable y con una experiencia de usuario clara, cumpliendo con las funcionalidades de listado, detalle, búsqueda, paginación y carga visual.

---

**¡Gracias por revisar este proyecto!**  
Si tienes sugerencias o mejoras, ¡no dudes en abrir un issue o pull request!