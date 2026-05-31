<div align="center">

<img width="220" src="https://cdn-icons-png.flaticon.com/512/300/300221.png" />

# 🌐 Google Login Frontend

### Aplicación Web de Autenticación con Google desarrollada con React, TypeScript y Vite 🚀

<p align="center">
  <b>Google Login Frontend</b> es una aplicación moderna que permite a los usuarios autenticarse mediante Google OAuth2 e integrarse fácilmente con APIs backend desarrolladas en Spring Boot, Node.js o cualquier plataforma compatible con JWT.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black">
  <img src="https://img.shields.io/badge/TypeScript-Language-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  <img src="https://img.shields.io/badge/Vite-BuildTool-646CFF?style=for-the-badge&logo=vite&logoColor=white">
  <img src="https://img.shields.io/badge/Google-OAuth2-4285F4?style=for-the-badge&logo=google&logoColor=white">
</p>

<p align="center">
  <a href="#-acerca-del-proyecto">Acerca</a> •
  <a href="#-características">Características</a> •
  <a href="#-componentes-principales">Componentes</a> •
  <a href="#-tecnologías-utilizadas">Tecnologías</a> •
  <a href="#-instalación">Instalación</a>
</p>

</div>

---

# 🌌 Acerca del proyecto

**Google Login Frontend** es una aplicación web creada con React, TypeScript y Vite que permite a los usuarios iniciar sesión utilizando sus cuentas de Google.

La aplicación se conecta con un backend para validar credenciales, registrar usuarios y generar tokens JWT para sesiones seguras.

El sistema permite:

* 🔐 Login con Google
* 👤 Gestión de usuarios autenticados
* 🎟️ Almacenamiento de JWT
* 🌐 Comunicación con API REST
* 📱 Diseño responsivo
* ⚡ Alto rendimiento gracias a Vite

---

# ✨ Características

## 🔐 Autenticación Google

* Inicio de sesión con Google
* Integración con Google OAuth2
* Obtención de credenciales seguras
* Experiencia de usuario simplificada

---

## 👤 Gestión de sesión

* Persistencia de sesión
* Almacenamiento de JWT
* Cierre de sesión
* Control de autenticación

---

## 🌐 Comunicación con Backend

* Integración con Spring Boot
* Consumo de APIs REST
* Manejo de respuestas JWT
* Gestión de errores

---

## 📱 Diseño Responsivo

* Compatible con móviles
* Compatible con tablets
* Compatible con escritorio
* Adaptación automática

---

# 🎨 Características visuales

## ✨ Interfaz moderna

* Diseño limpio
* Animaciones suaves
* Componentes reutilizables
* Experiencia intuitiva

---

## ⚡ Rendimiento optimizado

* Fast Refresh
* Carga rápida
* Optimización automática
* Bundles ligeros

---

## 🌙 Personalización

* Temas claros y oscuros
* Estilos adaptables
* Componentes flexibles

---

# 🧩 Componentes principales

## 🔐 Login Component

Componente encargado de la autenticación.

### Funcionalidades

* Botón Google Login
* Obtención de credenciales
* Comunicación con backend
* Manejo de errores

---

## 👤 User Profile Component

Visualización de información del usuario.

### Funcionalidades

* Foto de perfil
* Nombre
* Correo electrónico
* Estado de sesión

---

## 🏠 Home Component

Página principal de la aplicación.

### Funcionalidades

* Bienvenida
* Información del usuario
* Navegación principal

---

## 🚪 Logout Component

Administración del cierre de sesión.

### Funcionalidades

* Eliminar JWT
* Limpiar sesión
* Redireccionar usuario

---

# 🛠️ Tecnologías utilizadas

## ⚛️ Frontend

<p>
  <img src="https://skillicons.dev/icons?i=react,typescript,vite" />
</p>

* React 19
* TypeScript
* Vite
* JSX / TSX

---

## 🌐 Comunicación HTTP

<p>
  <img src="https://skillicons.dev/icons?i=javascript" />
</p>

* Axios
* Fetch API
* REST API

---

## 🎨 Diseño

<p>
  <img src="https://skillicons.dev/icons?i=tailwind" />
</p>

* Tailwind CSS
* CSS Modules
* Responsive Design

---

## 🧰 Herramientas

<p>
  <img src="https://skillicons.dev/icons?i=git,github,vscode,npm" />
</p>

* Git
* GitHub
* VS Code
* NPM

---

# 📂 Estructura del proyecto

```bash
GoogleLoginFrontend/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Login.tsx
│   │   ├── Profile.tsx
│   │   ├── Navbar.tsx
│   │   └── Logout.tsx
│   │
│   ├── services/
│   │   └── authService.ts
│   │
│   ├── pages/
│   │   ├── Home.tsx
│   │   └── LoginPage.tsx
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
│
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

---

# ⚡ Instalación

## 📋 Requisitos

* Node.js 18+
* NPM
* Google Cloud Console
* Backend API funcionando

---

# 🚀 Configuración del proyecto

## 1️⃣ Clonar repositorio

```bash
git clone https://github.com/isairey/GoogleLoginFrontend.git
```

---

## 2️⃣ Entrar al proyecto

```bash
cd GoogleLoginFrontend
```

---

## 3️⃣ Instalar dependencias

```bash
npm install
```

---

## 4️⃣ Instalar Google OAuth

```bash
npm install @react-oauth/google
```

---

## 5️⃣ Instalar Axios

```bash
npm install axios
```

---

# 🔑 Variables de entorno

Crear archivo:

```bash
.env
```

Agregar:

```env
VITE_GOOGLE_CLIENT_ID=TU_CLIENT_ID_DE_GOOGLE
VITE_API_URL=http://localhost:8080/api
```

---

# ▶️ Ejecutar aplicación

## Desarrollo

```bash
npm run dev
```

---

## Producción

```bash
npm run build
```

---

## Vista previa

```bash
npm run preview
```

---

# 🔄 Flujo de autenticación

## 1️⃣ Usuario

Hace clic en el botón:

```text
Continuar con Google
```

---

## 2️⃣ Google OAuth

Google autentica al usuario y devuelve una credencial segura.

---

## 3️⃣ Frontend

Envía el token recibido al backend:

```http
POST /api/auth/google
```

---

## 4️⃣ Backend

Valida la credencial y genera un JWT.

---

## 5️⃣ Frontend

Guarda el JWT en:

```javascript
localStorage
```

---

## 6️⃣ Usuario autenticado

Accede a las rutas protegidas de la aplicación.

---

# 📡 Integración con Backend

## Endpoint principal

```http
POST /api/auth/google
```

### Request

```json
{
  "credential": "GOOGLE_ID_TOKEN"
}
```

---

### Response

```json
{
  "token": "JWT_TOKEN",
  "nombre": "Isai Reyes",
  "email": "usuario@gmail.com",
  "foto": "https://..."
}
```

---

# 📊 Funcionalidades principales

## 🔐 Login Seguro

* Google OAuth2
* JWT Authentication
* Protección de sesiones

---

## 👤 Perfil de Usuario

* Nombre
* Correo
* Imagen de perfil
* Datos persistentes

---

## 🌐 Comunicación API

* Axios
* REST API
* Manejo de respuestas
* Control de errores

---

# 🧠 Objetivos del proyecto

## 🎯 Aprendizaje y desarrollo

* React
* TypeScript
* Vite
* OAuth2
* JWT
* APIs REST
* Integración Frontend/Backend
* Desarrollo Web Moderno

---

# 🚧 Roadmap

## 🔮 Próximas mejoras

* 🌙 Dark Mode
* 📱 PWA
* 🔑 Login con Facebook
* 🍎 Login con Apple
* 🪟 Login con Microsoft
* 🔄 Refresh Tokens
* 👥 Roles y permisos
* ☁️ Deploy en Vercel

---

# 🤝 Contribuciones

Las contribuciones son bienvenidas ❤️

## Cómo contribuir

1. Fork del proyecto

```bash
git checkout -b feature/nueva-funcionalidad
```

2. Commit

```bash
git commit -m "✨ Nueva funcionalidad"
```

3. Push

```bash
git push origin feature/nueva-funcionalidad
```

4. Crear Pull Request 🚀

---

# 👨‍💻 Desarrollador

<div align="center">

## Isai Reyes — Frontend Developer

Desarrollador apasionado por la creación de interfaces modernas, autenticación segura y aplicaciones web de alto rendimiento utilizando React, TypeScript y Vite 🚀

</div>

---

# 🌟 Apoya el proyecto

⭐ Dale una estrella

🍴 Haz Fork

📢 Comparte el proyecto

🔐 Contribuye al desarrollo de aplicaciones seguras y modernas

---

# 📜 Licencia

Proyecto Open Source orientado al aprendizaje y desarrollo de sistemas de autenticación modernos utilizando React, TypeScript, Vite y Google OAuth2.

---

<div align="center">

### 🌐 Google Login Frontend — Autenticación moderna y segura para aplicaciones web 🚀

</div>
