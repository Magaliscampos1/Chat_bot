# DeepSeek Web Chat

Una aplicación web moderna y estética para conversar con la inteligencia artificial de DeepSeek. El proyecto ha sido separado en dos módulos independientes (frontend y backend) para mayor escalabilidad y limpieza arquitectónica.

## Características
- **Interfaz Moderna**: Efectos de glassmorphism, modo oscuro con paleta de colores curada y micro-animaciones fluidas.
- **Arquitectura Separada**: El cliente y el servidor corren de forma independiente. El servidor expone una API REST con CORS habilitado.
- **Seguridad**: El cliente no intercambia llaves directamente con la API de DeepSeek, evitando problemas de CORS y exposición de la conexión al navegador.
- **Detección Automática de Cierre**: Si el usuario escribe mensajes como "terminar chat", "bye", "adiós" o "no tengo más preguntas", el asistente cerrará la sesión con gracia.

## Estructura
- `/frontend/`: Contiene `index.html`, `style.css`, y `app.js`. No utiliza frameworks pesados.
- `/backend/`: Contiene `server.js` y `package.json`. Es un servidor en Express configurado exclusivamente como API Proxy.

## Instalación y Ejecución

Al estar separados, ambos módulos operan independientemente:

### Backend (Node.js)
1. Abre una terminal y dirígete a la carpeta backend:
   ```bash
   cd "backend"
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Ejecuta el servidor:
   ```bash
   node server.js
   ```
   _El backend se iniciará en el puerto 3000._

### Frontend (HTML/CSS/JS)
Dado que es solo código estático, simplemente puedes:
1. Abrir el archivo `frontend/index.html` directamente en tu navegador (haciendo doble clic).
2. Opcionalmente, usar extensiones como "Live Server" en VSCode o cualquier servidor HTTP estático si prefieres emular un host local (ej. corriendo `npx serve` dentro de la carpeta frontend).

## Buenas Prácticas Implementadas
- Semántica HTML correcta.
- Arquitectura cliente/servidor modular.
- Manejo de CORS en el backend de forma segura para permitir peticiones del cliente estático.
- UI Responsiva y con feedbacks visuales mediante atributos disabled.
- Manejo proactivo de errores mediante try/catch en ambas capas.
