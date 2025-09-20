#  Documentación Técnica - Noticias Accesibles

##  Tecnologías utilizadas
- **React** (Vite) – Framework de JavaScript para el frontend.
- **React Router DOM** – Manejo de rutas y navegación entre páginas.
- **CSS3** – Estilos personalizados.
- **HTML5 semántico** – Uso de roles y atributos ARIA para accesibilidad.

---

##  Estructura del proyecto
```
src/
 ├── App.jsx       # Componente principal con navegación y rutas
 ├── App.css       # Estilos principales
 ├── main.jsx      # Punto de entrada con ReactDOM y BrowserRouter
 └── index.css     # Estilos globales
```

---

##  Instalación y ejecución
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/usuario/noticias-accesibles.git
   cd noticias-accesibles
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Ejecutar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abrir en el navegador:
   ```
   http://localhost:5173/
   ```

---
## 📌 Accesibilidad
- Navegación con **teclado** habilitada.
- Uso de **atributos ARIA** en menús y botones.
- Colores contrastados para mejorar la **lectura**.
- Enlaces y botones con estados **hover** y **focus**.

---

##  Despliegue
1. Generar la build optimizada:
   ```bash
   npm run build
   ```
2. Servir el contenido desde la carpeta `dist/` en un hosting (Netlify, Vercel, GitHub Pages).

---
